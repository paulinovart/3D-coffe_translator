import gsap from "gsap";

export class CoffeeBean {
  constructor(coffeeBeanModel, scene) {
    this.coffeeBeanModel = coffeeBeanModel.clone();
    this.scene = scene;
    this.init();
  }
  init() {
    console.log(this.coffeeBeanModel);
    this.coffeeBeanModel.position.set(0.1, 1, 0.1);
    this.coffeeBeanModel.scale.set(0.1, 0.1, 0.1);
    this.scene.add(this.coffeeBeanModel);

    this.beanFall();
  }

  beanFall() {
    gsap.to(this.coffeeBeanModel.position, {
      y: 0.2,
      duration: 1.5,
    });
  }
}
