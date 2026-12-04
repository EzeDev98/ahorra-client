// Request that turns a voice recording into text.
import { httpClient } from '@core/http/httpClient.js';

export const voiceApi = {
  transcribe: (blob) => {
    const form = new FormData();
    form.append('audio', blob, 'entry');
    return httpClient.post('/entries/transcribe', form);
  },
};
