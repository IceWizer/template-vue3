<template>
  <div>
    <h1>Liste des personnes</h1>
    <div class="--i-person-cards">

      <div v-for="person in personStore.persons" :key="person.id" class="--i-person-card">
        <i-title-2>
          {{ person.name }} {{ person.firstnames }}
        </i-title-2>
        <p>Né {{ person.birthname }}</p>
        <p v-if="person.birthDate">Né le {{ formatDate(person.birthDate) }}</p>
        <p v-if="person.deathDate">Décédé le {{ formatDate(person.deathDate) }}</p>
      </div>

      <Modal title="Ajouter une personne">
        <template #trigger="{ open }">
          <i-button class="--i-person-card --i-person-card-add" @click="open()">
            <plus-icon :size="50" />
            <span>Add Person</span>
          </i-button>
        </template>
        <template #body>
          <form ref="addPersonFormRef">
            <i-input-text name="name" placeholder="Nom" v-model="model.name" />
            <i-input-text name="firstnames" placeholder="Prénoms" v-model="model.firstnames" />
            <i-input-text name="birthname" placeholder="Nom de naissance" v-model="model.birthname" />
            <i-input-date name="birthDate" placeholder="Date de naissance" v-model="model.birthDate" />
            <i-input-number name="birthCertificate" placeholder="Numéro de certificat de naissance"
              v-model="model.birthCertificate" />
            <i-input-date name="deathDate" placeholder="Date de décès" v-model="model.deathDate" />
            <i-input-number name="deathCertificate" placeholder="Numéro de certificat de décès"
              v-model="model.deathCertificate" />
          </form>
        </template>
        <template #footer="{ close }">
          <i-button variant="flat" color="primary-green" @click="(e: Event) => { addPerson(); close(e) }">
            Ajouter
          </i-button>
          <i-button variant="flat" color="primary-green" @click="close">
            Annuler
          </i-button>
        </template>
      </Modal>
    </div>
    <div v-if="personStore.persons.length === 0">
      <h2>No persons found</h2>
    </div>
  </div>
</template>

<script setup lang="ts">
import IButton from '@/componants/me/IButton/IButton.vue';
import IInputDate from '@/componants/me/IInputDate/IInputDate.vue';
import IInputNumber from '@/componants/me/IInputNumber/IInputNumber.vue';
import IInputText from '@/componants/me/IInputText/IInputText.vue';
import ITitle2 from '@/componants/me/ITitle/ITitle2.vue';
import Modal from '@/componants/me/Modal/Modal.vue';
import useForm from '@/hooks/useForm';
import { usePersonStore } from '@/stores/person.store';
import { formatDate } from '@/utils/date.util';
import { onMounted } from 'vue';

import type { PersonCreateRequest } from '@/types/stores/person';

const personStore = usePersonStore();

const defaultAddPersonForm: Partial<PersonCreateRequest> = {
  name: undefined,
  firstnames: undefined,
  birthname: undefined,
  birthDate: undefined,
  deathDate: undefined,
  birthCertificate: undefined,
  deathCertificate: undefined,
}

const {
  form: addPersonFormRef,
  model,
} = useForm<Partial<PersonCreateRequest>>({
  name: 'addPersonForm',
  defaultValue: defaultAddPersonForm
});

onMounted(() => {
  personStore.index().then((persons) => {
    console.log(persons);
  }).catch((error) => {
    console.log(error);
  });
});

const addPerson = () => {
  personStore.create(model.value as PersonCreateRequest)
    .then(() => {
      personStore.index()
    }).catch((error) => {
      console.log(error);
    });
};
</script>

<style scoped lang="scss">
.--i-person-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-radius: 10px;
  padding: 10px;
  margin: 10px;
  width: 400px;
  height: 200px;
  background-color: rgba(var(--color-background-secondary), 0.5);
  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.2);
}

.--i-person-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.--i-person-card-add {
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}
</style>

<route lang="yaml">
name: dashboard
meta:
    requiresAuth: true
    redirectIfLoggedIn: false
    layout: DEFAULT_LAYOUT
</route>
