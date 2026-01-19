import { connectToDb } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { error } from "console";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  await connectToDb();

  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      throw error("password and email are required");
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    if (!hashedPassword) {
      throw error("password hashed failed");
    }
    const createUser = await User.create({
      email,
      password: hashedPassword,
    });

    if (!createUser) {
      throw error("failed to create user");
    }

    return NextResponse.json({
      success: true,
      message: "create user successfully",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({
      success: false,
      message: "create user failed",
    });
  }
}
