const UserModel= require('../Models/UserModel')

const {generateToken}= require('../Authorization/JwtAuth')

exports.signup = async (req, res) => {
  try {
    const { username, email, phonenumber, password } = req.body;

    if (!username || !email || !phonenumber || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    
    if (!/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({
        message: "Invalid email format"
      });
    }

    const existinguser = await UserModel.findOne({ email });

    if (existinguser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const newuser = new UserModel({
      username,
      email,
      phonenumber,
      password
    });

    await newuser.save();

    res.status(201).json({
      message: "Signup successfully"
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: "Internal server error"
    });
  }
};



exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({
        message: "Invalid email format"
      });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email"
      });
    }

    const matchPassword = await user.comparepassword(password);

    if (!matchPassword) {
      return res.status(401).json({
        message: "Wrong password"
      });
    }

    const payload = {
      id: user._id,
      email: user.email
    };

    const token = generateToken(payload);

    res.status(200).json({
      message: "Login successfully",
      token,
      user:{
        id:user._id,
        email:user.email
      }
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Internal server error"
    });
  }
};




exports.updateprofile= async(req,res)=>{
  try{
    const {username,email,phonenumber,currentpassword,newpassword}=req.body;

    const user= await UserModel.findById(req.user.id);

    if(!user){

      return res.status(404).json({
        message:'user not found'
      })
    }

    user.username= username || user.username;
    user.email= email || user.email;
    user.phonenumber= phonenumber || user.phonenumber

    if(newpassword){
      const match= await user.comparepassword(currentpassword)
      
      if(!match){
        return res.status(400).json({
          message:"Current password incorrect "
        })
      }
      user.password= newpassword
    }

    await user.save()

    res.status(200).json({
      message:"profile update succefully ",
      user:{
        id:user._id,
        username:user.username,
        email:user.email,
        phonenumber:user.phonenumber
      }
    })

  }

  catch(err){
    console.log(err)
    res.status(500).json({
      message:'internal server error'
    })

  }
}



