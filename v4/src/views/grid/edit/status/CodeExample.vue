<template>
  <div>
    <CodeLight path="grid/edit/status/Demo1">
      <template #tip>
        <!--编辑状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditStatus')">
          <div>开启 <ApiLink name="grid" prop="keep-source" /> 保存原始数据，并设置 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="showStatus" /> 显示单元格或行的编辑状态标记。</div>
          <div>不管是否使用自定义模板，列只要配置了 <ApiLink name="column" prop="edit-render" /> 或 <ApiLink name="column" prop="cell-render" />，默认都会自动监听数据变化并更新编辑状态。</div>
          <div>局部保存成功后，可以调用 <ApiLink name="grid" prop="reloadRow" /> 重新加载该行数据，将编辑状态恢复为初始状态。</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="warning" :title="$t('app.compTips.gridEditStatusD12')">
          <div>示例中点击「修改 name」会更新编辑状态并显示「局部保存」按钮；点击「修改 nickname（无效）」不会改变编辑状态，因为 nickname 未配置 <ApiLink name="column" prop="edit-render" /> 或 <ApiLink name="column" prop="cell-render" />，也未加入脏数据检查字段。</div>
          <div>使用自定义模板并开启校验时，需要在值发生变化后调用 <ApiLink name="grid" prop="updateStatus" /> 手动更新校验状态；如果列未配置 <ApiLink name="column" prop="edit-render" /> 或 <ApiLink name="column" prop="cell-render" />，但又希望监听其数据变化，可以通过 <ApiLink name="grid" prop="edit-dirty-config" /> 指定需要监听的字段。</div>
        </vxe-tip>
        <!--无效场景-->
        <vxe-tip status="error" :title="$t('app.compTips.gridEditStatusD13')">
          <div><ApiLink name="grid" prop="reloadRow" /> 仅适用于已存在的编辑行，对新增的临时行无效；新增场景直接更新本地数据即可。</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/status/Demo2">
      <template #tip>
        <!--编辑状态-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditStatusD21')">
          <div>默认情况下，只有配置了 <ApiLink name="column" prop="edit-render" /> 或 <ApiLink name="column" prop="cell-render" /> 的字段会自动监听数据变化并参与脏数据检查；修改其他字段（如示例中的 nickname）不会更新编辑状态。</div>
          <div>示例通过 <ApiLink name="grid" prop="edit-dirty-config" />.<ApiLink name="grid" prop="extraFields" /> 将 nickname 加入检查，使该字段修改后也能触发编辑状态；也可使用 <ApiLink name="grid" prop="edit-dirty-config" />.<ApiLink name="grid" prop="includeFields" /> 指定检查范围，或使用 <ApiLink name="grid" prop="edit-dirty-config" />.<ApiLink name="grid" prop="excludeFields" /> 排除字段。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
