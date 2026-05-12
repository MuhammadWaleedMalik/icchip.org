import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import SiteConfig from "@/models/SiteConfig";

async function isAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return false;

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    return decoded.role === "admin";
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    await connectDB();
    let config = await SiteConfig.findOne({});
    if (!config) {
      config = await SiteConfig.create({});
    }
    return NextResponse.json({ config });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const body = await req.json();
    await connectDB();
    let config = await SiteConfig.findOne({});
    if (!config) {
      config = await SiteConfig.create(body);
    } else {
      config = await SiteConfig.findOneAndUpdate({}, body, { new: true });
    }
    return NextResponse.json({ message: "Config updated successfully", config });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
