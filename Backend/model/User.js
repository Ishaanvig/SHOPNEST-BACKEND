
import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema =
new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 50,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },

    password: {
        type: String,
        required: true,
        minlength: 6,
        select: false,
    },

    role: {
        type: String,
        enum: [
            "user",
            "admin"
        ],
        default: "user",
    },
},
{
    timestamps: true,
}
);


// Compare Password
userSchema.methods.matchPassword =
async function (
enteredPassword
) {
return await bcrypt.compare(
enteredPassword,
this.password
);
}
// Compare password
userSchema.methods.isPasswordCorrect =
function(password){
return bcrypt.compare(
    password,
    this.password
  );
};
// Generate Access Token
userSchema.methods.generateAccessToken =
function(){
return jwt.sign({
_id:this._id,
email:this.email,
username:this.username
},
process.env.ACCESS_TOKEN_SECRET,
{
expiresIn:
process.env.ACCESS_TOKEN_EXPIRY
}
);
};
// Generate Refresh Token
userSchema.methods.generateRefreshToken =
function(){
return jwt.sign(
{
_id:this._id
},

process.env.REFRESH_TOKEN_SECRET,

{
expiresIn:
process.env.REFRESH_TOKEN_EXPIRY
}
);
};


const User =
mongoose.model(
"User",
userSchema
);

