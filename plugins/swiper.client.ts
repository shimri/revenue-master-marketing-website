import { register } from "swiper/element/bundle";
import 'swiper/swiper-bundle.css';

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook("app:created", () => { 
    register(); 
  });
});