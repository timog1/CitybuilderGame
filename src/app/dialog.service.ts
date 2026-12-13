import {
  Injectable,
  Type,
  ViewContainerRef,
  OutputRef
} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DialogService {

  open<C extends { result: OutputRef<R | null> }, R>(
    container: ViewContainerRef,
    component: Type<C>,
    inputs: Record<string, unknown> = {}
  ): Promise<R | null> {

    const componentRef = container.createComponent(component);

    // Inputs setzen
    for (const [key, value] of Object.entries(inputs)) {
      componentRef.setInput(key, value);
    }

    return new Promise<R | null>((resolve) => {

      let completed = false;

      const finish = (result: R | null) => {
        if (completed) return;

        completed = true;
        subscription.unsubscribe();
        componentRef.destroy();

        resolve(result);
      };

      const subscription = componentRef.instance.result.subscribe(finish);

      // Falls die Komponente anderweitig zerstört wird
      componentRef.onDestroy(() => {
        if (!completed) {
          completed = true;
          resolve(null);
        }
      });
    });
  }
}
