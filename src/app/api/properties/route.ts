import { NextResponse } from 'next/server';

// Dynamic import untuk menghindari masalah bundler
export async function GET() {
  try {
    // Gunakan better-sqlite3 langsung tanpa Prisma untuk kompatibilitas Next.js
    const Database = (await import('better-sqlite3')).default;
    const path = await import('node:path');
    
    const db = new Database(path.join(process.cwd(), 'prisma', 'dev.db'), { readonly: true });
    const properties = db.prepare('SELECT * FROM Property ORDER BY createdAt ASC').all();
    db.close();
    
    return NextResponse.json(properties);
  } catch (error) {
    console.error("Error fetching properties:", error);
    return NextResponse.json({ error: "Gagal mengambil data properti" }, { status: 500 });
  }
}
