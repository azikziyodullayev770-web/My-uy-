import { NextResponse } from 'next/server';

/**
 * Sends a standardized success response.
 */
export const sendSuccess = (data, status = 200) => {
  return NextResponse.json({
    success: true,
    data,
    timestamp: new Date().toISOString()
  }, { status });
};

/**
 * Sends a standardized error response.
 */
export const sendError = (message, code = 'INTERNAL_ERROR', status = 500) => {
  return NextResponse.json({
    success: false,
    error: {
      message,
      code,
      timestamp: new Date().toISOString()
    }
  }, { status });
};
