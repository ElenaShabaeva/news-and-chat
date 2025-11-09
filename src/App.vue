<template>
    <PageHeader v-if="showHeader"/>
    <main>
        <RouterView />
    </main>
</template>

<script>
import PageHeader from './components/PageHeader.vue';

export default{
  components: {PageHeader},
  computed: {
        showHeader() {
            const noHeaderRoutes = ['/login', '/registration']
            return !noHeaderRoutes.includes(this.$route.path) 
        },
    },
}
</script>

<style lang="less">

</style>
