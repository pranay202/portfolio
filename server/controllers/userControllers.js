import User from '../models/userModel.js';
import bcrypt from 'bcrypt';
import { createToken } from '../middlewares/auth.js';
import { sendOtpEmail } from '../Services/emailService.js'

// Register User 
export const register = async (req, res, next) => {
  try {
    const { firstName, lastName, username, email, dob, phoneNo, country ,password, confirmPassword, isAdmin } = req.body;

    // Validate request data
    // if (!firstName || !lastName || !username || !email || !dob || !password || !phoneNo || !country) {
    //   return res.status(400).json({
    //     success: false,
    //     message: 'Invalid data!',
    //   });
    // }
    
    // remove phoneNo and
    if (!firstName || !lastName || !username || !email || !dob || !password  || !country) {
      return res.status(400).json({
        success: false,
        message: 'Invalid data!',
      });
    }

    // Check if password is at least 6 characters long
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Password does not match!',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long!',
      });
    }

    // Check if username already exists
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({
        success: false,
        message: 'Username already exists',
      });
    }

    // Check if email already exists
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists',
      });
    }

    // const existingPhoneNo = await User.findOne({ phoneNo });
    // if(existingPhoneNo){
    //   return res.status(400).json({
    //     success: false,
    //     message: 'Phone Number already exist.'
    //   })
    // }

    // Generate OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString(); // Generates a 4-digit number
    const otpExpires = new Date(Date.now() + 2 * 60 * 1000); // OTP expires in 10 minutes

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user but not verify
    const user = await User.create({
      firstName,
      lastName,
      username,
      email,
      dob,
      country,
      phoneNo,
      password: hashedPassword,
      isAdmin: isAdmin || false,
      otp,
      otpExpires
    });

    // send the otp
    await sendOtpEmail(email, otp)

    // Generate a token
    const token = createToken(user._id, user.email);

    // Return response with user data and token
    res.status(201).json({
      success: true,
      message: 'User registered success. Please verify your email using you email',
      userId: user._id,
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
        phoneNo: user.phoneNo,
        country: user.country,
        email: user.email,
        dob: user.dob,
        isAdmin: user.isAdmin
      },
      token,
    });
  } catch (err) {
    return next(err);
  }
};

// verify User
export const verifyOtp = async (req, res, next) => {
  try {
    const { userId, otp } = req.body;

    // Validate input
    if (!userId || !otp) {
      return res.status(400).json({ success: false, message: "Invalid data!" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found!" });
    }

    // Check if OTP matches and hasn't expired
    if (user.otp !== otp || user.otpExpires < new Date()) {
      return res.status(400).json({ success: false, message: "Invalid or expired OTP!" });
    }

    // Mark the user as verified
    user.isVerified = true;
    user.otp = undefined; // Clear the OTP
    user.otpExpires = undefined; // Clear OTP expiry
    await user.save();

    res.status(200).json({ success: true, message: "Email verified successfully!" });
  } catch (err) {
    next(err);
  }
};

// resend the otp if user miss to verification
export const resendOtp = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required!",
      });
    }

    // Find the user by username
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    // Check if the user is already verified
    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "User is already verified!",
      });
    }

    // Check if the password matches
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid username or password!",
      });
    }

    // Generate a new OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString(); // 4-digit OTP
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // OTP expires in 10 minutes

    // Update the user's OTP and expiry
    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();

    // Send the new OTP to the user's email
    await sendOtpEmail(user.email, otp);

    res.status(200).json({
      success: true,
      message: "OTP has been resent successfully. Please check your email.",
    });
  } catch (err) {
    next(err);
  }
};


// Forgot Password - Send OTP
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    // Validate input
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required!",
      });
    }

    // Find the user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    // Generate a new OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString(); // 4-digit OTP
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // OTP expires in 10 minutes

    // Update the user's OTP and expiry
    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();

    // Send the OTP to the user's email
    await sendOtpEmail(user.email, otp, "forgot-password");

    res.status(200).json({
      success: true,
      message: "OTP has been sent to your email. Please check your inbox.",
    });
  } catch (err) {
    next(err);
  }
};


// Verify OTP and Reset Password
export const resetPassword = async (req, res, next) => {
  try {
    const { email, otp, newPassword, confirmPassword } = req.body;

    // Validate input
    if (!email || !otp || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required!",
      });
    }

    // Check if passwords match
    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match!",
      });
    }

    // Check if password length is sufficient
    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long!",
      });
    }

    // Find the user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    // Validate OTP and expiry
    if (user.otp !== otp || user.otpExpires < new Date()) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP!",
      });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update the user's password and clear OTP fields
    user.password = hashedPassword;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password has been reset successfully!",
    });
  } catch (err) {
    next(err);
  }
};

// Login User 
export const login = async (req, res, next) => {
  try {
    const { emailOrUsername, password } = req.body;

    // Validate request data
    if (!emailOrUsername || !password) {
      return res.status(400).json({
        success: false,
        message: 'Invalid data',
      });
    }

    // Check if password is at least 6 characters long
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long',
      });
    }

    // Check if username or email exists
    const user = await User.findOne({
      $or: [
        { email: emailOrUsername },
        { username: emailOrUsername },
      ],
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User does not exist!",
      });
    }

    if (!user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "User is not verified!",
      });
    }

    if (user.isFirebaseAuth) {
      return res.status(400).json({
        success: false,
        message: 'Wrong credentials',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Wrong credentials',
      });
    }

    // Generate a token
    const token = createToken(user._id, user.email);

    res.status(200).json({
      success: true,
      message: 'User logged in successfully',
      token,
    });
  } catch (err) {
    return next(err);
  }
};

// Google and Facebook Auth through Firebases
export const firebaseAuth = async (req, res, next) => {
  try {
    const { uid, email, name } = req.user;

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        isFirebaseAuth: true,
        email,
        firstName: name.split(' ')[0],
        lastName: name.split(' ')[1],
        username: uid,
        isVerified: true
      });
    }

    const token = createToken(user._id, user.email);

    res.status(200).json({
      success: true,
      message: 'User authenticated successfully',
      token,
    });
  } catch (err) {
    return next(err);
  }
};

// Auth Verify
export const verify = async (req, res, next) => {
  try {
    const user = req.user;

    if (user) {
      return res.status(200).json({
        success: true,
        isLogin: true
      });
    }
    if (!user) {
      return res.status(200).json({
        success: true,
        isLogin: false
      });
    }
  } catch (err) {
    return next(err);
  }
};


// Update User
export const updateUser = async (req, res, next) => {
  try {
    const { firstName, lastName, username, email, dob, country, phoneNo } = req.body;

    if (!firstName || !lastName || !username || !email || !dob || !country || !phoneNo) {
      return res.status(400).json({
        success: false,
        message: "Invalid data",
      });
    }

    const user = await User.findById(req.user._id);

    // Check if the user exists
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Check if the username is already taken by another user
    const usernameExists = await User.findOne({
      username, _id: { $ne: user._id },
    });

    if (usernameExists) {
      return res.status(400).json({
        success: false,
        message: "Username is already taken",
      });
    }

    // Check if the email is already taken by another user
    const emailExists = await User.findOne({
      email, _id: { $ne: user._id },
    });

    if (emailExists) {
      return res.status(400).json({
        success: false,
        message: "Email is already taken",
      });
    }

    user.firstName = firstName;
    user.lastName = lastName;
    user.username = username;
    user.email = email;
    user.dob = dob;
    user.phoneNo = phoneNo;
    user.country = country;

    const updatedUser = await user.save();

    res.status(200).json({
      success: true,
      message: "User updated successfully!",
      updatedUser,
    });
  } catch (err) {
    return next(err);
  }
};

// Get All Users
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      users
    });
  } catch (err) {
    return next(err);
  }
};

// 


// Get Logged In User
export const getUser = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      user: req.user
    });
  } catch (err) {
    return next(err);
  }
};