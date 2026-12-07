import Router from 'vue-router'
import Vue from 'vue'

Vue.use(Router)

const originalPush = Router.prototype.push
Router.prototype.push = function push(location, onResolve, onReject) {
    if (onResolve || onReject) return originalPush.call(this, location, onResolve, onReject)
    return originalPush.call(this, location).catch(err => err)
}

const createRouter = () => new Router({
    routes: [
        // 首页
        {
            path: '/',
            name: 'home',
            component: () => import('@/view/home/index')
        },
        // 首页第二页
        {
            path: '/page',
            name: 'Page',
            component: () => import('@/view/page/index1.vue')
        },
        // 学生上课篇
        {
            path: '/lesson/student',
            name: 'LessonStudent',
            component: () => import('@/view/lesson/student.vue')
        },
        {
            path: '/lesson/building',
            name: 'LessonBuilding',
            component: () => import('@/view/lesson/student2.vue')
        },
        // 食堂篇
        {
            path: '/canteen/student',
            name: 'StudentCanteen',
            component: () => import('@/view/canteen/student.vue')
        },
        // 教师食堂食堂篇
        {
            path: '/canteen/teacher',
            name: 'TeacherCanteen',
            component: () => import('@/view/canteen/teacher.vue')
        },
        // 校园网篇
        {
            path: '/network/student',
            name: 'StudentNetwork',
            component: () => import('@/view/network/student.vue')
        },
        // 教师校园网篇
        {
            path: '/network/teacher',
            name: 'TeacherNetwork',
            component: ()=>import('@/view/network/teacher.vue')
        },
        // 图书馆篇
        {
            path: '/library/student',
            name: 'StudentLibrary',
            component: () => import('@/view/library/student.vue')
        },
        // 教师图书馆篇
        {
            path: '/library/teacher',
            name: 'TeacherLibrary',
            component: ()=>import('@/view/library/teacher.vue')
        },
        // 运动篇
        {
            path: '/sport/student',
            name: 'StudentSport',
            component: () => import('@/view/sport/student.vue')
        },
        // 教师运动篇
        {
            path: '/sport/teacher',
            name: 'SportTeacher',
            component: ()=>import('@/view/sport/teacher.vue')
        },
        // 总结引入
        {
            path: '/person/student/intro',
            name: 'StudentPersonIntro',
            component: () => import('@/view/home/student.vue')
        },
        // 教师总结引入
        {
            path: '/person/teacher/intro',
            name: 'TeacherPersonIntro',
            component: () => import('@/view/home/teacher.vue')
        },
        // 个人形象
        {
            path: '/person/common/page',
            name: 'CommonPerson',
            component: () => import('@/view/page/common.vue')
        },
        // 结尾
        {
            path: '/end',
            name: 'End',
            component: () => import('@/view/home/end.vue')
        },
        // 结尾2
        {
            path: '/end2',
            name: 'End2',
            component: () => import('@/view/home/end2.vue')
        }, { path: '*', redirect: '/' }]
})

const router = createRouter()

export function resetRouter () {
    const newRouter = createRouter()
    router.matcher = newRouter.matcher // reset router
}

export default router
