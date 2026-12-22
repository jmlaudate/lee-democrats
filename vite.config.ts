import react from '@vitejs/plugin-react';
import {defineConfig, type Plugin} from 'vite';
import {calendarFile, calendarText} from './src/calendar';
import {events} from './src/data/events';

/** Writes one calendar file per event, because iPhones open a real .ics file most reliably. */
const calendarFiles: Plugin = {
  name: 'calendar-files',
  apply: 'build',
  generateBundle() {
    for (const event of events) {
      this.emitFile({type: 'asset', fileName: calendarFile(event), source: calendarText(event)});
    }
  },
};

// Relative paths let the built site run from any folder on the web host.
export default defineConfig({base: './', plugins: [react(), calendarFiles]});
