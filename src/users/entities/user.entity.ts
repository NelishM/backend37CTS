import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({
    required: [true, "Please add an email"],
    unique: true,
    trim: true,
    lowercase: true,
  })
  email: string;

  @Prop({ required: true, unique: true, trim: true })
  username: string;

  @Prop({
    required: [true, "Please add a password"],
    minlength: 6,
    select: false,
  })
  password: string;

  @Prop({ required: true, trim: true })
  phoneNumber: string;

  @Prop({ default: "default-profile.png", trim: true })
  profilePicture: string;

  @Prop()
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);