const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User, otp } = require("../../models");
const { generateRandomOtp } = require("../utils/utils");
const { SendMailToUser } = require("../services/EmailService");
const e = require("express");
const { LoginSchema } = require("../validation/userValidation");



const LoginUser = async (req, res) => {
  const { error, value } = LoginSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      status: false,
      message: error.details[0].message,
    });
  }
  try {
    const userExists = await User.findOne({ where: { email: value.email } });
    if (!userExists) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    const isPasswordValid = bcrypt.compareSync(
      value.password,
      userExists.passwordhash,
    );

    if (!isPasswordValid) {
      return res.status(400).json({
        status: false,
        message: "Invalid Password or Email address",
      });
    }

    const token = jwt.sign(
      {
        user_id: userExists.user_id,
        email: userExists.email,
        role: userExists.role,
      },
      process.env.SECRET_KEY,
      { expiresIn: "1h" },
    );

    console.log("secret key:", process.env.SECRET_KEY);
    res.setHeader("Authorization", token);
    console.log("see token", token);

    res.status(200).json({
      status: true,
      message: "Login successful",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while logging in the user" || error.message,
      error: error.message,
    });
  }
};

const startForgetPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const checkIfUserExists = await User.findOne({ where: { email } });
    if (!checkIfUserExists) {
      return res.status(404).json({
        status: false,
        message: "User with this email does not exist",
      });
    }

    const generatedOtp = generateRandomOtp();
    const otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes from now
    await otp.create({
      otp_code: generatedOtp,
      user_id: checkIfUserExists.user_id,
      expired_at: otpExpiry,
    });

    const UserPayload = {
      fullname: checkIfUserExists.fullname,
      email: checkIfUserExists.email,
      otp_code: generatedOtp,
    };

    await SendMailToUser(
      email,
      "Password Reset Request",
      UserPayload,
      "passwordresetTemplate",
    );

    res.status(200).json({
      status: true,
      message: "Password reset otp has been sent to your email",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while processing the request",
      error: error.message,
    });
  }
};

const completeForgetPassword = async (req, res) => {
  // Implementation for completing the forget password process
  try {
    const { email, otp_code } = req.params;
    const { new_password } = req.body;

    const userRecord = await User.findOne({ where: { email } });
    if (!userRecord) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    const validateOtp = await otp.findOne({
      where: { user_id: userRecord.user_id },
    });
    console.log("see222", validateOtp);
    if (!validateOtp) {
      return res.status(404).json({
        status: false,
        message: "OTP not found",
      });
    }

    if (Date.now() > validateOtp.expired_at) {
      await otp.destroy({ where: { user_id: userRecord.user_id } });
      return res.status(400).json({
        status: false,
        message: "OTP has expired",
      });
    }

    if (validateOtp.otp_code !== otp_code) {
      return res.status(400).json({
        status: false,
        message: "Invalid OTP",
      });
    }

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(new_password, salt);

    await User.update(
      { passwordhash: hashedPassword, passwordsalt: salt },
      { where: { user_id: userRecord.user_id } },
    );

    await otp.destroy({ where: { user_id: userRecord.user_id } });

    res.status(200).json({
      status: true,
      message: "Password has been reset successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while resetting the password",
      error: error.message,
    });
  }
};

module.exports = {
  // createUser,
  // verifyUser,
  LoginUser,
  startForgetPassword,
  completeForgetPassword,
};
