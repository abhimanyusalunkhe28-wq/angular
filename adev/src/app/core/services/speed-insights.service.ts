/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {inject, Injectable, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {injectSpeedInsights} from '@vercel/speed-insights';

/**
 * Service to initialize and manage Vercel Speed Insights.
 * This service is automatically initialized on application start through provideEnvironmentInitializer.
 */
@Injectable({
  providedIn: 'root',
})
export class SpeedInsightsService {
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    // Only initialize Speed Insights in the browser environment
    if (isPlatformBrowser(this.platformId)) {
      this.initializeSpeedInsights();
    }
  }

  private initializeSpeedInsights(): void {
    try {
      injectSpeedInsights({
        framework: 'angular',
      });
    } catch (error) {
      console.error('Failed to initialize Speed Insights:', error);
    }
  }
}
