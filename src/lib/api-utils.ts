import { NextResponse } from 'next/server';
import type { ApiResponse, PaginatedResponse } from '@/types';

export function successResponse<T>(data: T, message?: string, status = 200) {
  const body: ApiResponse<T> = { success: true, data };
  if (message) body.message = message;
  return NextResponse.json(body, { status });
}

export function errorResponse(error: string, status = 400) {
  return NextResponse.json({ success: false, error } as ApiResponse, { status });
}

export function paginatedResponse<T>(
  data: T[],
  total: number,
  page: number,
  limit: number,
) {
  const body: PaginatedResponse<T> = {
    success: true,
    data,
    total,
    page,
    pages: Math.ceil(total / limit),
  };
  return NextResponse.json(body);
}

export function serializeUser(user: Record<string, unknown>) {
  const { password, refreshToken, ...rest } = user;
  void password;
  void refreshToken;
  return rest;
}
