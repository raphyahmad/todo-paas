
import { NextRequest, NextResponse } from 'next/server'
import { pool } from '../../../lib/db'

function isAuthorized(req: NextRequest) {
  const apiKey = req.headers.get('x-api-key');
  return apiKey && apiKey === process.env.API_KEY;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { rows } = await pool.query('SELECT * FROM "Todo" ORDER BY "createdAt" DESC')
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { title } = await req.json()
  await pool.query('INSERT INTO "Todo" ("id","title","done","createdAt") VALUES (gen_random_uuid(), $1, false, NOW())', [title])
  return NextResponse.json({ ok: true }, { status: 201 })
}

export async function PUT(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id, done } = await req.json()
  await pool.query('UPDATE "Todo" SET "done"=$1 WHERE "id"=$2', [done, id])
  return NextResponse.json({ ok: true })
}

export async function DELETE(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await req.json()
  await pool.query('DELETE FROM "Todo" WHERE "id"=$1', [id])
  return NextResponse.json({ ok: true })
}
