<script setup>
import { ref } from 'vue';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';
import Card from 'primevue/card';
import { useToast } from 'primevue/usetoast';
import { useRouter } from 'vue-router';
import { supabase } from '@/lib/supabaseClient';

const toast = useToast();
const router = useRouter();

const username = ref('');
const password = ref('');
const errors = ref({ username: '', password: '' });

const handleLogin = async () => {
  errors.value = { username: '', password: '' };

  if (!username.value) errors.value.username = 'Kullanıcı adı boş bırakılamaz';
  if (!password.value) errors.value.password = 'Şifre boş bırakılamaz';

  if (!errors.value.username && !errors.value.password) {
    // Supabase'den admin sorgula
    const { data, error } = await supabase
        .from('admins')
        .select('*')
        .eq('name', username.value)
        .eq('password', password.value)
        .single();

    if (data && !error) {
      toast.add({ severity: 'success', summary: 'Giriş Başarılı', life: 3000 });
      localStorage.setItem('isAdminLoggedIn', 'true');
      router.push('/admin');
    } else {
      toast.add({ severity: 'error', summary: 'Kullanıcı adı veya şifre hatalı', life: 3000 });
    }
  }
};
const goToHomeview = () => {
  router.push({ name: "Home" });
};
</script>


<template>
  <Toast />
    <Button class="solOk" label="" icon="pi pi-arrow-left" severity="info" @click="goToHomeview" rounded style="position:fixed;" />
  <div class="login-wrapper">
    <Card class="login-card">
      <template #title>Admin Giriş</template>
      <template #content>
        <div class="field">
          <label for="username">Kullanıcı Adı</label>
          <span class="p-input-icon-left w-full">
            <i class="pi pi-user" />
            <InputText id="username" v-model="username" class="w-full" />
          </span>
          <small v-if="errors.username" class="error-text">{{ errors.username }}</small>
        </div>

        <div class="field">
          <label for="password">Şifre</label>
          <span class="p-input-icon-left w-full">
            <i class="pi pi-lock" />
            <Password id="password" v-model="password" toggleMask :feedback="false" class="w-full" />
          </span>
          <small v-if="errors.password" class="error-text">{{ errors.password }}</small>
        </div>

        <Button label="Giriş Yap" class="w-full mt-3" @click="handleLogin" />
      </template>
    </Card>
  </div>
</template>

<style scoped>
.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to right, #d1d5db, #e5e7eb);
  padding: 2rem;
}

.login-card {
  width: 100%;
  max-width: 400px;
  padding: 2rem;
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.1);
}

.field {
  margin-bottom: 1.5rem;
}

.error-text {
  color: #dc2626;
  font-size: 0.75rem;
  margin-top: 0.25rem;
}
</style>
