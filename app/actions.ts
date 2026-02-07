'use server';

import { db } from '../db';
import { scans } from '../db/schema';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

// 1. Define the rules for valid data
const scanSchema = z.object({
  visitorName: z.string().min(2, "Name too short"),
  visitorContact: z.string().min(10, "Invalid number"),
  venueId: z.number(),
  metaData: z.any().optional(),
});

// 2. The function that saves data to the database
export async function submitScan(formData: any) {
  // Check if data is valid
  const result = scanSchema.safeParse(formData);

  if (!result.success) {
    return { success: false, error: "Invalid data format" };
  }

  try {
    // Insert into Supabase
    await db.insert(scans).values({
      venueId: result.data.venueId,
      visitorName: result.data.visitorName,
      visitorContact: result.data.visitorContact,
      // FIX: Convert 'undefined' to 'null' for the database
      metaData: result.data.metaData || null,
    });

    // Refresh the dashboard
    revalidatePath('/dashboard');
    return { success: true };
  } catch (e) {
    console.error("Database Error:", e);
    return { success: false, error: "Database Error" };
  }
}