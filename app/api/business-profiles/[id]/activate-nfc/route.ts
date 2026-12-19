import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(
  request: Request,
  context: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await context.params;

    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
      include: {
        nfcCards: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const profile = await prisma.businessProfile.findFirst({
      where: { id, userId: user.id },
      select: { id: true },
    });

    if (!profile) {
      return NextResponse.json(
        { error: "Profile not found or access denied." },
        { status: 404 }
      );
    }

    const eligibleCards = user.nfcCards.filter(
      (card) =>
        card.status === "ACTIVE" &&
        (!card.expiresAt || card.expiresAt > new Date())
    );

    if (eligibleCards.length !== 1) {
      return NextResponse.json(
        {
          error: eligibleCards.length === 0
            ? "No eligible active NFC card."
            : "Multiple NFC cards found. Select a card first.",
        },
        { status: 409 }
      );
    }

    const card = eligibleCards[0];

    const updated = await prisma.nfcCard.updateMany({
      where: {
        id: card.id,
        userId: user.id,
        status: "ACTIVE",
        OR: [
          { expiresAt: null },
          { expiresAt: { gt: new Date() } },
        ],
      },
      data: {
        activeBusinessProfileId: profile.id,
      },
    });

    if (updated.count !== 1) {
      return NextResponse.json(
        { error: "NFC card is no longer available." },
        { status: 409 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Business profile activated on NFC card.",
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Server error",
      },
      {
        status: 500,
      }
    );
  }
}