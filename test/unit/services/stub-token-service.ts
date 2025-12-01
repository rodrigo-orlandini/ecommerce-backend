import {
  TokenPayload,
  TokenService,
} from 'src/authentication/application/services/token-service';

export class StubTokenService implements TokenService {
  async signAsync(payload: string | TokenPayload): Promise<string> {
    const mockToken =
      typeof payload === 'string' ? payload : payload.id.toString();

    return Promise.resolve(mockToken);
  }
}
