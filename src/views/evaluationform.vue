<template>
  <div class="min-h-screen p-8 bg-gray-100" style="font-family: 'Prompt', sans-serif;">
    <br>
    <br>
    <br>
    <br>
    <h2 class="text-2x1 font-bold mb-6 text-center">
      แบบฟอร์มประเมินครู
    </h2>

    <div v-if="assignment" class="bg-white p-6 rounded-x1 shadow-md max-w-x1 mx-auto">

      <p class="text-lg font-semibold">{{ assignment.teacher }}</p>
      <p class="text-gray-600">{{ assignment.department }}</p>
      <p class="text-sm bg-blue-200 text-blue-788 px-2 py-1 rounded-md inline-block mt-1">
        {{ assignment.period }}
      </p>

      <hr class="my-4" />

      <form @submit.prevent="submitForm">
        <label class="block font-medium mt-4">1. ความรับผิดชอบ</label>
        <select v-model="form.responsibility" class="border w-full p-2 rounded-lg" required>
          <option value="">เลือกคะแนน</option>
          <option v-for="n in 5" :key="n">{{ n }}</option>
        </select>

        <label class="block font-medium mt-4">2. การสอน</label>
        <select v-model="form.teaching" class="border w-full p-2 rounded-1g" required>
          <option value="">เลือกคะแนน</option>
          <option v-for="n in 5" :key="n">{{ n }}</option>
        </select>

        <label class="block font-medium mt-4">ความคิดเห็นเพิ่มเติม</label>
        <textarea v-model="form.comment" class="border w-full p-2 rounded-1g" rows="3"></textarea>

        <button class="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-1g shadow">
          ส่งแบบประเมิน
        </button>

      </form>
    </div>

  </div>
</template>

<script>
export default {
  name: "EvaluationForm",
  props: ["id"],

  data() {
    return {
      assignment: null,
      responsibility: "", // ❗คงไว้ตามของเดิม
      form: {
        responsibility: "", // ✅ เพิ่มให้ตรง v-model
        teaching: "",
        comment: ""
      }
    }
  },

  async created() {
    // ✅ แก้ลำดับ + string interpolation เท่านั้น
    const res = await fetch(`https://dummyjson.com/users/${this.id}`)
    const user = await res.json()

    this.assignment = {
      id: user.id,
      teacher: `${user.firstName} ${user.lastName}`,
      period: "รอบที่ 1/2568",
      department: user.company?.department || "ไม่ระบุ",
      email: user.email
    }
  },

  methods: {
    submitForm() {
      const evaluation = {
        id: Date.now(),
        userId: this.assignment.id,
        teacher: this.assignment.teacher,
        department: this.assignment.department,
        period: this.assignment.period,
        responsibility: Number(this.form.responsibility),
        teaching: Number(this.form.teaching),
        comment: this.form.comment,
        totalScore:
          Number(this.form.responsibility) +
          Number(this.form.teaching),
        date: new Date().toLocaleDateString("th-TH")
      }

      const list = JSON.parse(localStorage.getItem("evaluations")) || []
      list.push(evaluation)
      localStorage.setItem("evaluations", JSON.stringify(list))

      alert("ส่งแบบประเมินเรียบร้อย!")
      this.$router.push("/report")
    }
  }
}
</script>
