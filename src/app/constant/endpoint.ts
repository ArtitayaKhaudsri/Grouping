import { Injectable } from '@angular/core';
import { environment as env } from '../../environment/environment'

@Injectable({
  providedIn: 'root'
})
export class EndpointConst {
    readonly USER_ENDPOINT: string = `${env.dummyUrl}/users`;
}