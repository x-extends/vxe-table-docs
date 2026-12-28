<template>
  <div>
    <CodeLight>
      <template #tip>
        <!--AI Skill-->
        <vxe-tip status="primary" :title="$t('app.aside.menu.globalSkill')">
          <div>官方提供 AI Skill 技能包，可以通过 npx 直接在项目中局部或全局导入，详情查看 <vxe-link href="https://github.com/x-extends/vxe-skills" target="_blank" status="primary">GitHub 仓库</vxe-link>。</div>
        </vxe-tip>
      </template>

      <template #use>
        <pre>
          <pre-code language="shell">
            // 安装 Skill
            npx skills add https://github.com/x-extends/vxe-skills --skill vxe-ui-v4
          </pre-code>
        </pre>
        <pre>
          <pre-code language="shell">
            // 更新 Skill 到最新版本
            npx skills update vxe-ui-v4
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
