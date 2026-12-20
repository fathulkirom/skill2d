import {scalePoint} from 'd3-scale';
import {WaterDiagram} from '../Production';

const labels=['Evaporation','Condensation','Precipitation','Runoff','Collection'];
const positions=scalePoint<string>().domain(labels).range([265,1655]);
const xPositions=labels.map((label)=>positions(label) ?? 0);

export const D3T07 = () => <WaterDiagram positions={xPositions} label="D3 SCALE LAYOUT"/>;
