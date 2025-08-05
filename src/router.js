import { createRouter, createWebHashHistory } from "vue-router";
import IsBasvurucmp from "../../../proje_deneme2/basvuru_sitesi/src/views/IsBasvuru.vue";
import stajBasvurucmp  from "../../../proje_deneme2/basvuru_sitesi/src/views/stajBasvuru.vue";
import anaEkrancmp  from "../../../proje_deneme2/basvuru_sitesi/src/views/anaEkran.vue";
import admincmp from    "../../../proje_deneme2/basvuru_sitesi/src/views/AdminDashboard.vue";
import adminpasscmp from    "../../../proje_deneme2/basvuru_sitesi/src/views/adminLog.vue";

const routes =[{
    path : '/Is',
    component : IsBasvurucmp,
    name:'job'
},
{
    path : '/',
    component : anaEkrancmp,
    name : 'Home',
},
{
    path : '/stajyer',
    component : stajBasvurucmp 
},
{
    path : '/admin',
    component : admincmp,
    name: 'adminPanel',
    meta: { requiresAuth: true }
},
    {
        path:'/adminpass',
        component : adminpasscmp,
        name : 'adminpassPanel'
    }];

const router = createRouter({
    routes : routes,
    history: createWebHashHistory()
});

router.beforeEach((to, from, next) => {
    const isLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';

    if (to.meta.requiresAuth && !isLoggedIn) {
        next('/adminpass');
    } else {
        next();
    }
});

export default router;