// filepath: /Users/jared/Repos/cerious-widgets/projects/cerious-app/src/main.ts
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';
import { CeriousWidgetsModule, ColumnMenuPlugin } from 'projects/ngx-cerious-widgets/src/public-api';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
	providers: [
		importProvidersFrom(
			FormsModule,
			CeriousWidgetsModule.forRoot({
				plugins: [ColumnMenuPlugin],
				pluginOptions: {
					'ColumnMenu': {
						enableColumnMenu: true,
						enablePinning: true,
						enableGroupBy: true
					}
				}
			})
		)
	]
});
