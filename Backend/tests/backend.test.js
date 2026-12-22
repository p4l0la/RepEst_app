import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { sanitizeCsvCell } from '../src/utils/constants.js';
import { requireAdmin } from '../src/middlewares/auth.js';
import { errorHandler } from '../src/middlewares/errorHandler.js';
import { AppError, ERROR_CODES } from '../src/utils/errors.js';

test('sanitizeCsvCell neutraliza CSV Formula Injection (=, +, -, @)', () => {
  assert.equal(sanitizeCsvCell('=SUM(A1:A2)'), '"\'=SUM(A1:A2)"');
  assert.equal(sanitizeCsvCell('+1234'), '"\'+1234"');
  assert.equal(sanitizeCsvCell('-500'), '"\'-500"');
  assert.equal(sanitizeCsvCell('@cmd'), '"\'@cmd"');
  assert.equal(sanitizeCsvCell('Texto "normal"'), '"Texto ""normal"""');
});

test('requireAdmin bloquea a usuarios con rol Trabajador', () => {
  let capturedErr = null;
  requireAdmin({ user: { id: 'u1', rol: 'Trabajador' } }, {}, (err) => {
    capturedErr = err;
  });
  assert.ok(capturedErr instanceof AppError);
  assert.equal(capturedErr.statusCode, 403);
  assert.equal(capturedErr.code, ERROR_CODES.ACCESO_RESTRINGIDO_ADMIN);
});

test('requireAdmin permite acceso a usuarios Admin', () => {
  let capturedErr = null;
  requireAdmin({ user: { id: 'u1', rol: 'Admin' } }, {}, (err) => {
    capturedErr = err;
  });
  assert.equal(capturedErr, undefined);
});

test('errorHandler formatea AppError con estructura JSON estándar', () => {
  let statusCode = null;
  let body = null;
  const mockRes = {
    status(code) {
      statusCode = code;
      return this;
    },
    json(payload) {
      body = payload;
      return this;
    }
  };

  errorHandler(
    new AppError(409, ERROR_CODES.VERSION_CONFLICT, 'Conflicto de versión'),
    {},
    mockRes,
    () => {}
  );

  assert.equal(statusCode, 409);
  assert.equal(body.error.code, 'VERSION_CONFLICT');
  assert.equal(body.error.message, 'Conflicto de versión');
});

test('JWT firma y verificación local funciona correctamente', () => {
  const secret = 'test_secret_1234567890';
  const token = jwt.sign({ sub: 'abc', rol: 'Admin' }, secret, { expiresIn: '5m' });
  const decoded = jwt.verify(token, secret);
  assert.equal(decoded.sub, 'abc');
  assert.equal(decoded.rol, 'Admin');
});
