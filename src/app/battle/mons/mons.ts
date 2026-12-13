import {Component, Inject, inject, input} from '@angular/core';

import mazeMon from '../assets/mons/maze.png';
import {ConstantsService} from '../../constants.service';
import {Mon} from '../Monst/Monsst.Abstract';
@Component({
  selector: 'app-mons',
  standalone: true,
  templateUrl: './mons.html',
  styleUrl: './mons.css'
})
export class mons {

  mons = input<Mon[] | null>();


}
