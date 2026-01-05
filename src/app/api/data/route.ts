import { NextResponse } from 'next/server';
export async function GET() {
  return NextResponse.json({
    receitas: { realizada: 3.03, previsaoInicial: 2.35, previsaoAtualizada: 2.60 },
    despesas: { empenhado: 2.69, liquidado: 2.17, saldoAEmpenhar: 1.14, fixado: 2.35 }
  });
}
