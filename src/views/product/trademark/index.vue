<template>
  <div>
    <el-card class="box-class">
      <el-button type="primary" icon="Plus" @click="addTrademark"
        >添加品牌</el-button
      >
      <el-table style="margin: 10px 0px" border :data="tableData">
        <el-table-column
          label="序号"
          type="index"
          width="80px"
        ></el-table-column>
        <el-table-column label="品牌名称" prop="tmName"></el-table-column>
        <el-table-column label="品牌LOGO">
          <template #="{ row }">
            <img :src="row.logoUrl" style="width: 100px; height: 100px" />
          </template>
        </el-table-column>
        <el-table-column label="品牌操作">
          <template #="{ row }">
            <el-button
              size="small"
              icon="Edit"
              type="primary"
              @click="updateTrademark(row)"
            ></el-button>

            <el-popconfirm
              :title="`你确定要删除${row.tmName}吗?`"
              icon="delete"
              width="240px"
              @confirm="deleteTrademark(row.id)"
            >
              <template #reference>
                <el-button
                  size="small"
                  icon="Delete"
                  type="primary"
                ></el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        @current-change="getTrademarkInfo"
        @size-change="sizeChange"
        v-model:current-page="pageNow"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 30, 40]"
        :background="true"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
      />
    </el-card>
    <el-dialog
      v-model="dialogFormVisible"
      :title="trademarkParams.id ? '修改品牌' : '添加品牌'"
    >
      <el-form
        style="width: 80%"
        :model="trademarkParams"
        :rules="rules"
        ref="formRef"
      >
        <el-form-item label="品牌名称" label-width="100px" prop="tmName">
          <el-input
            placeholder="请输入品牌名称"
            v-model="trademarkParams.tmName"
          ></el-input>
        </el-form-item>
        <el-form-item label="品牌图片" label-width="100px" prop="logoUrl">
          <el-upload
            class="avatar-uploader"
            :http-request="uploadFile"
            :show-file-list="false"
            :on-success="handleAvatarSuccess"
            :before-upload="beforeAvatarUpload"
          >
            <img
              v-if="trademarkParams.logoUrl"
              :src="trademarkParams.logoUrl"
              class="avatar"
            />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="primary" @click="cancel">取消</el-button>
        <el-button type="primary" @click="confirm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, nextTick } from 'vue';
import type { UploadProps } from 'element-plus';
import { fileUpload } from '@/api/fileLoad/index';
import {
  reqHasTrademark,
  addOrUpdateTrademark,
  reqDeleteTrademark,
} from '@/api/product/trademark';
import type {
  trademarkResponseData,
  Records,
  Trademark,
} from '@/api/product/trademark/type';
import { ElMessage } from 'element-plus';

let pageNow = ref<number>(1);

let pageSize = ref<number>(10);

let total = ref<number>(0);

let tableData = ref<Records>([]);

let formRef = ref();

let dialogFormVisible = ref<boolean>(false);

let trademarkParams = reactive<Trademark>({
  tmName: '',
  logoUrl: '',
});

const getTrademarkInfo = async () => {
  const res: trademarkResponseData = await reqHasTrademark(
    pageNow.value,
    pageSize.value,
  );

  if (res.code === 200) {
    total.value = res.data.total;
    tableData.value = res.data.records;
  } else {
    ElMessage.error('异常，' + `${res.message}`);
  }
};

onMounted(() => {
  getTrademarkInfo();
});

const sizeChange = () => {
  pageNow.value = 1;
  getTrademarkInfo();
};

const addTrademark = () => {
  trademarkParams.tmName = '';
  trademarkParams.logoUrl = '';
  trademarkParams.id = undefined;
  dialogFormVisible.value = true;

  /* formRef.value?.clearValidate('tmName');
  formRef.value?.clearValidate('logoUrl'); */
  nextTick(() => {
    formRef.value.clearValidate('tmName');
    formRef.value.clearValidate('logoUrl');
  });
};

const updateTrademark = (row: any) => {
  nextTick(() => {
    formRef.value.clearValidate('tmName');
    formRef.value.clearValidate('logoUrl');
  });
  /* trademarkParams.tmName = row.tmName;
  trademarkParams.logoUrl = row.logoUrl;
  trademarkParams.id = row.id; */
  Object.assign(trademarkParams, row);
  dialogFormVisible.value = true;
};

const cancel = () => {
  dialogFormVisible.value = false;
};

const confirm = async () => {
  await formRef.value.validate();

  const res: any = await addOrUpdateTrademark(trademarkParams);
  if (res.code === 200) {
    ElMessage.success(trademarkParams.id ? '修改品牌成功' : '添加品牌成功');
    dialogFormVisible.value = false;
    pageNow.value = trademarkParams.id ? pageNow.value : 1;
    getTrademarkInfo();
  } else {
    ElMessage.error(trademarkParams.id ? '修改品牌失败' : '添加品牌失败');
    dialogFormVisible.value = false;
  }
};

const handleAvatarSuccess: UploadProps['onSuccess'] = (
  response,
  uploadFile,
) => {
  trademarkParams.logoUrl = response.data;
  formRef.value.clearValidate('logoUrl');
};

const uploadFile = async (option: any) => {
  const formData = new FormData();
  console.log(option, '上传文件');
  formData.append('file', option.file);

  try {
    const res: any = await fileUpload(formData);
    if (res.code === 200) {
      option.onSuccess(res);
    }
  } catch (err) {
    option.onError(err);
  }
};

const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
  if (
    rawFile.type !== 'image/jpeg' &&
    rawFile.type !== 'image/png' &&
    rawFile.type !== 'image/gif'
  ) {
    ElMessage.error('Avatar picture must be JPG format!');
    return false;
  } else if (rawFile.size / 1024 / 1024 > 4) {
    ElMessage.error('Avatar picture size can not exceed 4MB!');
    return false;
  }
  return true;
};

const validateName = (rule: any, value: any, callback: any) => {
  if (value.trim().length >= 2) {
    callback();
  } else {
    callback(new Error('品牌名称必须大于2位'));
  }
};

const validateLogoUrl = (rule: any, value: any, callback: any) => {
  if (value) {
    callback();
  } else {
    callback(new Error('品牌logo不能为空'));
  }
};

const rules = {
  tmName: [{ required: true, trigger: 'blur', validator: validateName }],
  logoUrl: [{ required: true, validator: validateLogoUrl }],
};

const deleteTrademark = async (id: number) => {
  const res = await reqDeleteTrademark(id);
  if (res.code === 200) {
    ElMessage.success('删除成功');
    pageNow.value = 1;
    getTrademarkInfo();
  } else {
    ElMessage.error(res.message);
  }
};
</script>

<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}
.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}
.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
