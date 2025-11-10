import { AnimationController } from '@ionic/angular';

export const slideTransition = (baseEl: HTMLElement, opts?: any) => {
  const animationCtrl = new AnimationController();

  const enteringEl = opts.enteringEl;
  const leavingEl = opts.leavingEl;

  const rootTransition = animationCtrl
    .create()
    .duration(400)
    .easing('ease-in-out');

  const enterAnimation = animationCtrl
    .create()
    .addElement(enteringEl)
    .fromTo('transform', 'translateX(100%)', 'translateX(0)')
    .fromTo('opacity', '0.3', '1');

  const leaveAnimation = animationCtrl
    .create()
    .addElement(leavingEl)
    .fromTo('transform', 'translateX(0)', 'translateX(-40%)')
    .fromTo('opacity', '1', '0.3');

  rootTransition.addAnimation([enterAnimation, leaveAnimation]);
  return rootTransition;
};
