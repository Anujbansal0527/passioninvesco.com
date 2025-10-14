import { ConnectDB } from "@/lib/db/ConnectDB";
import SocialMediaModel from "@/lib/models/SocialMedia";
import { NextResponse } from "next/server";

// ✅ POST
export async function POST(req) {
  await ConnectDB();
  try {
    const { id, title, url } = await req.json();
    if (id) {
      await SocialMediaModel.findByIdAndUpdate(id, { title, url });
      return NextResponse.json({ success: true, message: "Updated successfully" });
    } else {
      await SocialMediaModel.create({ title, url });
      return NextResponse.json({ success: true, message: "Created successfully" });
    }
  } catch (error) {
    console.error("POST error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// ✅ PATCH
export async function PATCH(req) {
  await ConnectDB();
  try {
    const { id, isHidden } = await req.json();
    if (!id) return NextResponse.json({ success: false, message: "ID required" }, { status: 400 });

    await SocialMediaModel.findByIdAndUpdate(id, { isHidden });
    return NextResponse.json({ success: true, message: "Visibility updated" });
  } catch (error) {
    console.error("PATCH error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// ✅ DELETE
export async function DELETE(req) {
  await ConnectDB();
  try {
    const { id } = await req.json();
    if (!id) return NextResponse.json({ success: false, message: "ID required" }, { status: 400 });

    await SocialMediaModel.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "Deleted successfully" });
  } catch (error) {
    console.error("DELETE error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// ✅ GET
export async function GET() {
  await ConnectDB();
  try {
    const data = await SocialMediaModel.find().sort({ createdAt: -1 });
    return NextResponse.json(data);
  } catch (error) {
    console.error("GET error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
