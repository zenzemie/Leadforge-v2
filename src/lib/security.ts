/**
 * LeadForge AI - Security Utilities
 * 
 * Centralized security helpers for authentication, authorization,
 * input validation, and secure API design.
 * 
 * @security-engineer
 */

import { NextRequest, NextResponse } from 'next/server';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

// ==============================================================================
// TYPES
// ==============================================================================

export interface AuthUser {
  id: string;
  email: string;
  role: 'authenticated' | 'service_role' | 'anon';
}

export interface AuthResult {
  user: AuthUser | null;
  error: string | null;
}

export interface RateLimitConfig {
  limit: number;
  windowMs: number;
}

export interface SecureRouteOptions {
  requireAuth: boolean;
  checkLeadOwnership?: boolean;
  allowedRoles?: string[];
  rateLimit?: RateLimitConfig;
}

// ==============================================================================
// AUTHENTICATION
// ==============================================================================

/**
 * Get Supabase client for service operations (bypasses RLS)
 * WARNING: Only use in secure server contexts
 */
export function getServiceClient(): SupabaseClient {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  
  if (!supabaseUrl || !serviceKey) {
    throw new Error('Missing Supabase service credentials');
  }
  
  return createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false },
  });
}

/**
 * Get Supabase client for authenticated user operations (respects RLS)
 */
export function getUserClient(token: string): SupabaseClient {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl || !anonKey) {
    throw new Error('Missing Supabase credentials');
  }
  
  return createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false },
    global: {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  });
}

/**
 * Authenticate a request via Bearer token
 */
export async function authenticateRequest(
  request: NextRequest
): Promise<AuthResult> {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { user: null, error: 'Missing or invalid authorization header' };
    }
    
    const token = authHeader.split(' ')[1];
    
    if (!token) {
      return { user: null, error: 'Token is empty' };
    }
    
    const supabase = getUserClient(token);
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      return { user: null, error: error?.message || 'Invalid token' };
    }
    
    return {
      user: {
        id: user.id,
        email: user.email || '',
        role: 'authenticated',
      },
      error: null,
    };
  } catch (err: unknown) {
    console.error('Auth error:', err);
    return { user: null, error: 'Authentication failed' };
  }
}

/**
 * Require authentication - returns 401 if not authenticated
 */
export async function requireAuth(request: NextRequest): Promise<AuthUser> {
  const { user, error } = await authenticateRequest(request);
  
  if (error || !user) {
    throw new AuthError('Unauthorized', 401);
  }
  
  return user;
}

// ==============================================================================
// AUTHORIZATION
// ==============================================================================

/**
 * Check if a lead belongs to the specified user
 */
export async function checkLeadOwnership(
  leadId: string,
  userId: string
): Promise<boolean> {
  try {
    const supabase = getServiceClient();
    
    const { data, error } = await supabase
      .from('leads')
      .select('user_id')
      .eq('id', leadId)
      .single();
    
    if (error || !data) {
      return false;
    }
    
    return data.user_id === userId;
  } catch {
    return false;
  }
}

/**
 * Require lead ownership - returns 403 if user doesn't own the lead
 */
export async function requireLeadOwnership(
  leadId: string,
  userId: string
): Promise<void> {
  const isOwner = await checkLeadOwnership(leadId, userId);
  
  if (!isOwner) {
    throw new AuthError('Forbidden: You do not own this lead', 403);
  }
}

/**
 * Verify campaign ownership
 */
export async function checkCampaignOwnership(
  campaignId: string,
  userId: string
): Promise<boolean> {
  try {
    const supabase = getServiceClient();
    
    const { data, error } = await supabase
      .from('campaigns')
      .select('user_id')
      .eq('id', campaignId)
      .single();
    
    if (error || !data) {
      return false;
    }
    
    return data.user_id === userId;
  } catch {
    return false;
  }
}

/**
 * Custom authentication error
 */
export class AuthError extends Error {
  constructor(message: string, public statusCode: number = 401) {
    super(message);
    this.name = 'AuthError';
  }
}

// ==============================================================================
// INPUT VALIDATION & SANITIZATION
// ==============================================================================

/**
 * Validate UUID format
 */
export function isValidUUID(id: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number (basic international format)
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

/**
 * Sanitize string input to prevent XSS
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '') // Remove angle brackets
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
}

/**
 * Validate required fields in request body
 */
export function validateRequired<T extends Record<string, unknown>>(
  body: T,
  requiredFields: (keyof T)[]
): { valid: boolean; missing: string[] } {
  const missing = requiredFields.filter(field => {
    const value = body[field];
    return value === undefined || value === null || value === '';
  });
  
  return {
    valid: missing.length === 0,
    missing: missing.map(String),
  };
}

/**
 * Validate request body is an object (not array, not primitive)
 */
export function isValidJsonObject(body: unknown): boolean {
  return body !== null && typeof body === 'object' && !Array.isArray(body);
}

// ==============================================================================
// API KEY AUTHENTICATION (For Internal Services)
// ==============================================================================

/**
 * Validate internal API key
 * Note: For production, use JWT tokens instead
 */
export function validateApiKey(request: Request): boolean {
  const apiKey = request.headers.get('x-api-key');
  const expectedKey = process.env.INTERNAL_API_KEY;
  
  if (!apiKey || !expectedKey) {
    return false;
  }
  
  // Use timing-safe comparison to prevent timing attacks
  return timingSafeEqual(apiKey, expectedKey);
}

/**
 * Require valid API key - throws if invalid
 */
export function requireApiKey(request: Request): void {
  if (!validateApiKey(request)) {
    throw new AuthError('Invalid or missing API key', 401);
  }
}

/**
 * Timing-safe string comparison
 */
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }
  
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  
  return result === 0;
}

// ==============================================================================
// RATE LIMITING (Using Upstash Redis)
// ==============================================================================

/**
 * Simple in-memory rate limiter for development
 * In production, use Upstash Redis
 */
const memoryStore = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  identifier: string,
  limit: number,
  windowMs: number
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const record = memoryStore.get(identifier);
  
  if (!record || record.resetAt < now) {
    memoryStore.set(identifier, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, resetAt: now + windowMs };
  }
  
  if (record.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: record.resetAt };
  }
  
  record.count++;
  return { allowed: true, remaining: limit - record.count, resetAt: record.resetAt };
}

/**
 * Rate limit middleware wrapper
 */
export function withRateLimit(
  handler: (request: NextRequest, ...args: unknown[]) => Promise<NextResponse>,
  config: RateLimitConfig
) {
  return async (request: NextRequest, ...args: unknown[]) => {
    // Use user ID if authenticated, otherwise use IP
    const identifier = request.headers.get('x-user-id') || 
                      request.headers.get('x-forwarded-for') || 
                      'anonymous';
    
    const { allowed, remaining, resetAt } = checkRateLimit(
      identifier,
      config.limit,
      config.windowMs
    );
    
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many requests', retryAfter: Math.ceil((resetAt - Date.now()) / 1000) },
        { status: 429, headers: { 'Retry-After': String(Math.ceil((resetAt - Date.now()) / 1000)) } }
      );
    }
    
    const response = await handler(request, ...args);
    response.headers.set('X-RateLimit-Remaining', String(remaining));
    response.headers.set('X-RateLimit-Reset', String(resetAt));
    
    return response;
  };
}

// ==============================================================================
// SECURE RESPONSE HELPERS
// ==============================================================================

/**
 * Create a secure JSON response
 */
export function jsonResponse<T>(
  data: T,
  status: number = 200,
  headers?: Record<string, string>
): NextResponse {
  const responseHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  };
  
  return NextResponse.json(data, { status, headers: responseHeaders });
}

/**
 * Create an error response that doesn't leak stack traces
 */
export function errorResponse(
  message: string,
  status: number = 500,
  isProduction: boolean = process.env.NODE_ENV === 'production'
): NextResponse {
  const response: { error: string; code?: string } = { error: message };
  
  // Only include error codes in production for debugging
  if (!isProduction) {
    response.code = 'DEV_MODE';
  }
  
  return NextResponse.json(response, { status });
}

/**
 * Generic error handler for route handlers
 */
export function handleRouteError(
  error: unknown,
  _request: Request
): NextResponse {
  console.error('Route error:', error);
  
  if (error instanceof AuthError) {
    return errorResponse(error.message, error.statusCode);
  }
  
  // Don't leak error details in production
  return errorResponse(
    'An internal error occurred',
    500,
    process.env.NODE_ENV === 'production'
  );
}

// ==============================================================================
// AUDIT LOGGING
// ==============================================================================

/**
 * Log an audit event
 */
export async function auditLog(
  action: string,
  resourceType: string,
  resourceId: string | null,
  userId: string | null,
  metadata?: Record<string, unknown>
): Promise<void> {
  try {
    const supabase = getServiceClient();
    
    await supabase.from('audit_log').insert({
      user_id: userId,
      action,
      resource_type: resourceType,
      resource_id: resourceId,
      metadata,
      created_at: new Date().toISOString(),
    });
  } catch (err) {
    // Don't fail the main operation if audit logging fails
    console.error('Audit log error:', err);
  }
}

// ==============================================================================
// SECURE ROUTE WRAPPER
// ==============================================================================

/**
 * Decorator-style wrapper for secure route handling
 * Usage:
 * ```
 * export const POST = withSecureHandler(async (request, user) => {
 *   // your handler code here
 *   // user is automatically authenticated
 * }, { requireAuth: true });
 * ```
 */
export function withSecureHandler(
  handler: (request: NextRequest, user: AuthUser) => Promise<NextResponse>,
  options: SecureRouteOptions = { requireAuth: true }
) {
  return async (request: NextRequest) => {
    try {
      // Check authentication if required
      if (options.requireAuth) {
        await requireAuth(request);
      }
      
      // Get user for handler
      const { user } = await authenticateRequest(request);
      
      // Call the handler
      return await handler(request, user!);
    } catch (error) {
      return handleRouteError(error, request);
    }
  };
}

// ==============================================================================
// SECURITY HEADERS
// ==============================================================================

/**
 * Security headers to apply to all responses
 */
export const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';",
};

// ==============================================================================
// EXPORTS
// ==============================================================================

const SecurityUtils = {
  // Auth
  authenticateRequest,
  requireAuth,
  getServiceClient,
  getUserClient,
  
  // Authorization
  checkLeadOwnership,
  requireLeadOwnership,
  checkCampaignOwnership,
  AuthError,
  
  // Validation
  isValidUUID,
  isValidEmail,
  isValidPhone,
  sanitizeInput,
  validateRequired,
  isValidJsonObject,
  
  // API Key
  validateApiKey,
  requireApiKey,
  
  // Rate Limiting
  checkRateLimit,
  withRateLimit,
  
  // Response Helpers
  jsonResponse,
  errorResponse,
  handleRouteError,
  
  // Audit
  auditLog,
  
  // Security Headers
  SECURITY_HEADERS,
};

export default SecurityUtils;
