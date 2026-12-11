<template>
  <v-dialog
    :model-value="sheet !== null"
    max-width="760"
    scrollable
    @update:model-value="open => { if (!open) $emit('close'); }"
  >
    <v-card
      v-if="sheet"
      class="info-sheet"
    >
      <v-card-title class="d-flex align-center">
        <v-icon
          :icon="sheet.icon"
          class="mr-2"
        />
        {{ sheet.title }}
        <v-spacer />
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          title="Close"
          @click="$emit('close')"
        />
      </v-card-title>
      <v-card-text>
        <p
          v-for="(para, i) in sheet.intro"
          :key="'intro' + i"
          class="info-sheet-intro"
        >
          <template
            v-for="(part, j) in pieces(para)"
            :key="j"
          >
            <code v-if="part.code">{{ part.text }}</code>
            <template v-else>
              {{ part.text }}
            </template>
          </template>
        </p>
        <section
          v-for="section in sheet.sections"
          :key="section.title"
        >
          <h3 class="info-sheet-heading">
            {{ section.title }}
          </h3>
          <v-table
            v-if="section.rows.length"
            density="compact"
            class="info-sheet-table"
          >
            <tbody>
              <tr
                v-for="[command, meaning] in section.rows"
                :key="command"
              >
                <td class="info-sheet-command">
                  {{ command }}
                </td>
                <td>
                  <template
                    v-for="(part, j) in pieces(meaning)"
                    :key="j"
                  >
                    <code v-if="part.code">{{ part.text }}</code>
                    <template v-else>
                      {{ part.text }}
                    </template>
                  </template>
                </td>
              </tr>
            </tbody>
          </v-table>
          <p
            v-if="section.note"
            class="info-sheet-note"
          >
            <template
              v-for="(part, j) in pieces(section.note)"
              :key="j"
            >
              <code v-if="part.code">{{ part.text }}</code>
              <template v-else>
                {{ part.text }}
              </template>
            </template>
          </p>
        </section>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    // The sheet to show (see assets/infoSheets.js), or null for none
    sheet: {
      type: Object,
      default: null,
    },
  },
  emits: ['close'],
  methods: {
    /** Split text into plain parts and `code` parts. */
    pieces(text) {
      return text.split('`').map((t, i) => ({ text: t, code: i % 2 === 1 }));
    },
  },
};
</script>

<style>
.info-sheet-intro {
  margin-bottom: 8px;
}
.info-sheet-heading {
  margin: 16px 0 4px;
  font-size: 16px;
  font-weight: 500;
}
/* The same width in every section, so the columns line up down the sheet */
.info-sheet-command {
  font-family: monospace;
  font-size: 14px;
  width: 290px;
  padding-right: 24px !important;
}
.info-sheet-table table {
  table-layout: fixed;
}
.info-sheet-note {
  margin-top: 6px;
  opacity: 0.85;
}
.info-sheet code {
  font-family: monospace;
  font-size: 14px;
  padding: 0 3px;
  border-radius: 3px;
  background-color: rgba(128, 128, 128, 0.2);
}
</style>
