import mongoose, {Schema} from "mongoose";
import mo from "mongoose-paginate-v2";
const videoSchema = new Schema(
    {
  videoFile:{
    type: String,
    required: true
  },
  thumbnail:{
    type: String,
    required: true
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,   
        required: true,

    },
    duration: {
        type: String,   
        required: true,     

    },
    views: {
        type: Number,
        default: 0  

    },

    isPublished: {
        type: Boolean,
        default: true      

    },

    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true  
    },
    category: {
        type: String,   
        required: true,
    },
},
{
    timestamps: true
})

videoSchema.plugin(mo)

export const video = mongoose.model("Video", videoSchema);