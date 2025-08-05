import { createApp } from 'vue'
import App from './App.vue';
import "@/assets/site.css";
import router from './router';
import PrimeVue from "primevue/config";
import 'primevue/resources/themes/saga-blue/theme.css'      // tema (başka tema da seçebilirsin)
import 'primevue/resources/primevue.min.css'                // temel stiller
import 'primeicons/primeicons.css'
import ToastService from 'primevue/toastservice';
import 'primeflex/primeflex.css'
import './assets/site.css'



const app = createApp(App);
app.use(router);
app.use(PrimeVue);
app.use(ToastService);
app.mount('#app');

