import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function POST() {
  try {
    const cookieStore = cookies();
    cookieStore.delete('app_access_token');

    return NextResponse.json({
      success: true,
      message: 'Desconectado com sucesso'
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Erro ao sair' },
      { status: 500 }
    );
  }
}
