import Matter from 'matter-js';
import {T04Scene, type CupState} from '../Production';

const trajectory: CupState[] = (() => {
  const engine = Matter.Engine.create({enableSleeping:false});
  engine.gravity.x = 0;
  engine.gravity.y = 1;
  engine.gravity.scale = .001;
  const cup = Matter.Bodies.rectangle(920,648,64,88,{friction:.72,frictionAir:.035,restitution:.08,density:.001});
  const table = Matter.Bodies.rectangle(960,740,1600,70,{isStatic:true,friction:.82});
  const handTarget = Matter.Bodies.circle(970,645,3,{isStatic:true});
  Matter.Composite.add(engine.world,[cup,table]);
  let grip: Matter.Constraint | null = null;
  const states: CupState[] = [];
  for(let frame=0; frame<192; frame++) {
    if(frame===84) {
      grip=Matter.Constraint.create({bodyA:cup,bodyB:handTarget,pointA:{x:28,y:-7},length:0,stiffness:.92,damping:.28});
      Matter.Composite.add(engine.world,grip);
    }
    if(frame>=84&&frame<172) {
      const pick=Math.max(0,Math.min(1,(frame-90)/34));
      const lower=Math.max(0,Math.min(1,(frame-145)/27));
      Matter.Body.setPosition(handTarget,{x:970+44*pick+65*lower,y:645-60*pick+60*lower});
    }
    if(frame===172&&grip) { Matter.Composite.remove(engine.world,grip); grip=null; }
    states.push({x:cup.position.x,y:cup.position.y,angle:cup.angle});
    Matter.Engine.update(engine,1000/24);
  }
  Matter.Composite.clear(engine.world,false);
  return states;
})();

export const MatterT04 = () => <T04Scene cupStates={trajectory} label="MATTER.JS"/>;
