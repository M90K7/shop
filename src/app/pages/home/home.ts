import { Component, inject, makeStateKey, PendingTasks, REQUEST, signal, TransferState } from '@angular/core';

const FormKey = makeStateKey<{ name: string; age: number; }>('form');

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  private readonly _pendingTasks = inject(PendingTasks);
  private readonly _transferState = inject(TransferState);
  private request = inject(REQUEST, { optional: true });
  userAgent = this.request?.headers.get('user-agent') || '';

  name = signal('');
  age = signal(0);

  constructor() {
    const hasFormKey = this._transferState.hasKey(FormKey);
    console.log('Has form key:', hasFormKey);
    if (hasFormKey) {

      const formData = this._transferState.get(FormKey, { name: '', age: 0 });
      this.name.set(formData.name);
      this.age.set(formData.age);
      this._transferState.remove(FormKey);
    }

    if (this.request?.body) {
      const cleanupTask = this._pendingTasks.add();

      this.request.formData().then((formData) => {
        try {
          if (formData) {
            this.name.set(formData.get('name')?.toString() || '');
            this.age.set(Number(formData.get('age')) || 0);
            const data = { name: this.name(), age: this.age() };
            console.log('Parsed form data:', data);
            this._transferState.set(FormKey, data);
          }
        } catch (e) {
          // handle JSON parse error
          console.error('Failed to parse request body:', e);
        } finally {
          cleanupTask();
        }
      });
    }

    // if (this.request?.body) {
    //   const cleanupTask = this._pendingTasks.add();

    //   // خواندن کل بدنه به صورت یک‌باره به عنوان ArrayBuffer
    //   this.request.arrayBuffer().then((buffer) => {
    //     try {
    //       if(!buffer) return;
    //       // تبدیل بایت‌های خام به رشته (Decode)
    //       const decoder = new TextDecoder('utf-8');
    //       const decodedString = decoder.decode(buffer);

    //       // تبدیل رشته به آبجکت (اگر دیتا JSON است)
    //       const bodyData = JSON.parse(decodedString);

    //       this.name = bodyData.name || '';
    //       this.age = Number(bodyData.age) || 0;

    //       console.log('All bytes decoded at once:', bodyData);

    //       // ذخیره در وضعیت برای انتقال به کلاینت
    //       this._transferState.set(FormKey, bodyData);

    //     } catch (e) {
    //       console.error('Failed to decode buffer:', e);
    //     } finally {
    //       cleanupTask();
    //     }
    //   }).catch(err => {
    //     console.error('Error fetching arrayBuffer:', err);
    //     cleanupTask();
    //   });
    // }

    // if (this.request?.body) {
    //   const cleanupTask = this._pendingTasks.add();

    //   // استفاده از .json() به جای .formData()
    //   this.request.json().then((body) => {
    //     try {
    //       if (body) {
    //         // استخراج دیتا مستقیماً از شیء JSON
    //         this.name = body.name || '';
    //         this.age = Number(body.age) || 0;

    //         const data = { name: this.name, age: this.age };
    //         console.log('Parsed JSON body:', data);

    //         // ذخیره در TransferState برای جلوگیری از اجرای مجدد در کلاینت
    //         this._transferState.set(FormKey, data);
    //       }
    //     } catch (e) {
    //       console.error('Failed to process JSON body:', e);
    //     } finally {
    //       // اعلام پایان تسک سروری برای تکمیل رندر
    //       cleanupTask();
    //     }
    //   }).catch(err => {
    //     console.error('Error reading body stream:', err);
    //     cleanupTask();
    //   });
    // }

  }
}
