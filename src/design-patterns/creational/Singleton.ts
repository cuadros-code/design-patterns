export class Singleton {

  private static instanceClass: Singleton;

  private constructor() {}

  public static get instance(): Singleton {

    if( this.instanceClass == null ) {
      this.instanceClass = new Singleton();
    }

    return this.instanceClass;
  }

}