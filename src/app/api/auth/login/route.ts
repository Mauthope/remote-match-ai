import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    const serverPassword = process.env.APP_PASSWORD || 'admin123';

    if (!password || password.trim() !== serverPassword.trim()) {
      return NextResponse.json(
        { success: false, error: 'Senha incorreta. Tente novamente.' },
        { status: 401 }
      );
    }

    // Set auth cookie for 30 days
    const cookieStore = cookies();
    cookieStore.set('app_access_token', 'authenticated_session_token_valid', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 60 * 60 // 30 days
    });

    return NextResponse.json({
      success: true,
      message: 'Autenticado com sucesso'
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Erro no login' },
      { status: 500 }
    );
  }
}
