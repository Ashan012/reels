import mongoose, { Schema, model, models } from "mongoose";

export const VideoDimension = {
  width: 1080,
  height: 1920,
} as const;

interface IVideo {
  _id?: mongoose.Types.ObjectId;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  controls?: boolean;
  transformation?: {
    width: number;
    height: number;
    quality?: number;
  };
  updatedAt?: Date;
  createdAt?: Date;
}

export const VideoSchema = new Schema<IVideo>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    videoUrl: {
      type: String,
      required: true,
    },
    thumbnailUrl: {
      type: String,
      required: true,
    },
    controls: {
      type: Boolean,
      default: true,
    },
    transformation: {
      width: {
        type: Number,
        default: VideoDimension.width,
      },
      height: {
        type: Number,
        default: VideoDimension.height,
      },
      quality: {
        type: Number,
        min: 1,
        max: 100,
      },
    },
  },
  { timeStamp: true },
);

const Video = models?.Video || model<IVideo>("Video", VideoSchema);

export default Video;
