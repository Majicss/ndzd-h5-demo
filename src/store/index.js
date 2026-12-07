import Vue from 'vue'
import Vuex from 'vuex'
Vue.use(Vuex)
const student={sumLessonJie:168,sumLessonKeshi:126,sumLessonZaobaJie:24,sumLessonWankeJie:12,mostBuilding:'示例教学楼',mostBuildingJie:45,mostClassroom:'示例教室',mostClassroomJie:22,libraryAppointCishu:42,sumLibraryStudy:186,sumLibraryStudyRank:128,libraryEnterCishu:68,libraryEnterCishuRank:214,gymAppointCishu:28,gymAppointCishuRank:96,most_IDcardChongzhi:2400,mostCanteenConsume:'示例食堂',mostCanteenConsumeMoney:1860,accumulateWebUseHour:320,accumulateWebFlow_GB:105}
const teacher={most_IDcardChongzhi:1200,mostCanteenConsume:'示例食堂',mostCanteenConsumeMoney:940,accumulateWebFlow_GB:72,gymAppointCishu:16,libraryEnterCishu:34}
function mock(role){ const t=role==='teacher'; return {info:{name:t?'示例老师':'示例同学',identity:t?'1':'2',type:t?1:2,personType:t?7:2,gender:'1'},annualData:{...(t?teacher:student)}} }
export default new Vuex.Store({state:mock('student'),mutations:{SET_DEMO_ROLE(state,role){const v=mock(role);state.info=v.info;state.annualData=v.annualData}}})
