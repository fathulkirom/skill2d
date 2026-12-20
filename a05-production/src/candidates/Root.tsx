import {Composition} from 'remotion';
import {ProductionCompositions} from '../Production';
import {MatterT04} from './MatterCandidate';
import {D3T07} from './D3Candidate';

const Matter = () => <Composition id="T04-Matter" component={MatterT04} width={1920} height={1080} fps={24} durationInFrames={192}/>;
const D3 = () => <Composition id="T07-D3" component={D3T07} width={1920} height={1080} fps={24} durationInFrames={192}/>;
export const CandidateRoot = () => <><ProductionCompositions/><Matter/><D3/></>;
