const mongoose= require('mongoose')
const bcrypt= require('bcrypt')
const UserSchema= mongoose.Schema({

    username:{
        type:String,
        required:true,
        minlength:5
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match: [/\S+@\S+\.\S+/, "Please use a valid email"]
    },
    phonenumber:{

             type: String,
             required: true,
             unique: true,

    },
    password:{
        type:String,
        required:true,
        minlength:6
    }

    
})


// hased password
UserSchema.pre("save", async function () {
  try {
    if (!this.isModified("password")) return;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(this.password, salt);

    this.password = hashedPassword;

  } catch (err) {
    throw err;
  }
});


// compared password

UserSchema.methods.comparepassword= async function (enterpassword){
    return await bcrypt.compare(enterpassword,this.password)
};



const user= mongoose.model('Userdata',UserSchema)

module.exports= user;

