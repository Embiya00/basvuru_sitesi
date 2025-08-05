<template>
  <div class="p-6 min-h-screen" style="background-color:rgba(192,192,192,0.6)" >
    <Card class="shadow-2xl rounded-2xl" style="min-height: 800px;">
      <template #title>Admin Paneli <Button label="Çıkış Yap" severity="danger" style="position:relative;" @click="logout()"/></template>


      <template #content>
        <TabView class="mt-4">
          <TabPanel header="İş Başvuruları">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
              <div class="card flex justify-center">
                <AutoComplete v-model="searchQuery" :suggestions="items" @complete="search" placeholder="Özellik ara..." />
              </div>
              <div class="flex gap-2">
<!--                <Dropdown v-model="selectedUniversity" :options="universities" placeholder="Üniversite Filtrele" class="w-48 p-inputtext-sm" />

                <Calendar v-model="selectedDate" dateFormat="yy-mm-dd" placeholder="Tarih Seç" class="p-inputtext-sm" />-->
                <Button  label="Temizle" class="p-button-sm" @click="applyFilters" style="width: 100%;"/>

              </div>
            </div>
            <DataTable :value="filteredIsBasvurular" stripedRows paginator :rows="5" responsiveLayout="scroll" class="p-datatable-filter-rule">
              <Column field="name" header="Ad Soyad" />
              <Column field="email" header="Email" />
              <Column field="phone" header="Telefon" />
              <Column field="university" header="Üniversite" />
              <Column header="Tarih">
                <template #body="slotProps">
                  {{ formatDate(slotProps.data.created_at) }}
                </template>
              </Column>
              <Column header="CV">
                <template #body="slotProps">
                  <a :href="slotProps.data.cv_url" target="_blank" class="text-blue-500 underline">CV Aç</a>
                </template>
              </Column>
            </DataTable>
          </TabPanel>

          <TabPanel header="Staj Başvuruları">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
              <AutoComplete v-model="searchQuery" :suggestions="items" @complete="search" placeholder="Özellik ara.."/>
              <div class="flex gap-2">
<!--                <Dropdown v-model="selectedUniversity" :options="universities" placeholder="Üniversite Filtrele" class="w-48 p-inputtext-sm" />
                <Calendar v-model="selectedDate" dateFormat="yy-mm-dd" placeholder="Tarih Seç" class="p-inputtext-sm" />-->
                <Button  label="Temizle" class="p-button-sm" @click="applyFilters" style="width: 100%;"/>
              </div>
            </div>
            <DataTable :value="filteredStajBasvurular" stripedRows paginator :rows="5" responsiveLayout="scroll">
              <Column field="name" header="Ad Soyad" />
              <Column field="email" header="Email" />
              <Column field="phone" header="Telefon" />
              <Column field="university" header="Üniversite" />
              <Column header="Tarih">
                <template #body="slotProps">
                  {{ formatDate(slotProps.data.created_at) }}
                </template>
              </Column>
              <Column header="CV">
                <template #body="slotProps">
                  <a :href="slotProps.data.cv_url" target="_blank" class="text-blue-500 underline">CV Aç</a>
                </template>
              </Column>
            </DataTable>
          </TabPanel>
        </TabView>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { supabase } from '@/lib/supabaseClient';
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import TabView from 'primevue/tabview'
import TabPanel from 'primevue/tabpanel'
import Card from 'primevue/card'
//import InputText from 'primevue/inputtext';
//import Dropdown from 'primevue/dropdown';
//import Calendar from 'primevue/calendar';
import Button from 'primevue/button';
import AutoComplete from 'primevue/autocomplete';
//import Select from 'primevue/select';
import router from "@/router";



const searchQuery = ref('');
const selectedUniversity = ref(null);
const selectedDate = ref(null);
const universities = ref([]);

const isBasvurular = ref([]);
const stajBasvurular = ref([]);

const filteredIsBasvurular = computed(() => {
  if (!isBasvurular.value) return [];

  return isBasvurular.value.filter((item) => {
    const matchesSearch =
        item.name?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        item.email?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        item.phone?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        item.university.toLowerCase().includes(searchQuery.value.toLowerCase());


    /*const matchesUniversity =
        !selectedUniversity.value || item.university === selectedUniversity.value;
*/
   /* const matchesDate =
        !selectedDate.value || item.created_at?.slice(0, 10) === selectedDate.value.toLocaleDateString('tr-TR').slice(0, 10);
*/
    return matchesSearch /*matchesUniversity*/ /*&& matchesDate*/;
  });
});
const filteredStajBasvurular = computed(() => {
  if (!stajBasvurular.value) return [];

  return stajBasvurular.value.filter((item) => {
    const matchesSearch =
        item.name?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        item.email?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        item.phone?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        item.university.toLowerCase().includes(searchQuery.value.toLowerCase());

    const matchesUniversity =
        !selectedUniversity.value || item.university === selectedUniversity.value;

    const matchesDate =
        !selectedDate.value || item.created_at?.slice(0, 10) === selectedDate.value.toISOString().slice(0, 10);

    return matchesSearch && matchesUniversity && matchesDate;
  });
});

const applyFilters = () => {
  selectedUniversity.value="";
  selectedDate.value="";
  searchQuery.value= "";
};

onMounted(async () => {
  const { data: isData, error: isError } = await supabase
      .from('is-basvurulari')
      .select('*')
      .order('created_at', { ascending: false });

  const { data: stajData, error: stajError } = await supabase
      .from('staj-basvurulari')
      .select('*')
      .order('created_at', { ascending: false });

  if (isError) console.error('İş başvurusu çekme hatası:', isError);
  if (stajError) console.error('Staj başvurusu çekme hatası:', stajError);

  isBasvurular.value = isData ?? [];
  stajBasvurular.value = stajData ?? [];

  // Üniversiteleri ayıkla
  const uniqueUnis = [...new Set((isData ?? []).map(b => b.university).filter(Boolean))];
  universities.value = uniqueUnis;
});

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("tr-TR"); // örn: 29.07.2025
}

function logout() {
  localStorage.removeItem('isAdminLoggedIn'); // oturumu kapat
  router.push('/adminpass'); // giriş ekranına yönlendir
}

</script>


<style scoped>


.tabview .p-tabview-panels {
  @apply bg-white rounded-xl p-4;
}

</style>
