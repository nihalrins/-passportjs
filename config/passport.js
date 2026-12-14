import LocalStrategy  from 'passport-local';
import bcrypt from 'bcrypt';
import User from '../models/user.js';

export default function configurepassport(passport){
     passport.use(new LocalStrategy(
        {
            usernameField:'email',
            passwordField:'password'
        },
         async(email,password,done)=>{
            try{
                 const user=await User.findOne({email:email.tolowercase() });
                 if(!user){
                     return done(null,false,{
                        message:" Invalid username or password"
                     })
                 }

                 const ismatch=await bcrypt.compare(password,user.password);
                 if(!isMatch){
                    return done(null,false,{
                        message:"Invalid email or password"
                    })
                 }
                 return done(null,user)
            }catch(error){
                return domne(error)
            }
         }
     ));

     passport.serializeUser((user,done)=>{
         done(null,user.id)
     })

     passport.deserializeUser(async(id,done)=>{
         try{
            const user=await User.findById(id);
        if(!user){
            return done(null,false)
        
        }
        done(null,user)

}catch(error){
    done(error);

}
})
}