<template>
  <div>
    <Navbar />
    <div class="container">
      <div class="legal-document">
        <h1>法律免责声明</h1>
        <div class="document-content">
          <section>
            <h2>第一条 总则</h2>
            <p>欢迎使用学校费用评价平台（以下简称"本平台"）。在使用本平台之前，请您仔细阅读本免责声明。使用本平台即表示您已充分理解并同意接受本声明的全部内容。</p>
          </section>

          <section>
            <h2>第二条 平台性质</h2>
            <p>本平台是一个信息分享和评价平台，旨在为用户提供学校费用相关的信息参考。本平台不对用户发布的信息的真实性、准确性、完整性进行任何形式的保证或担保。</p>
          </section>

          <section>
            <h2>第三条 用户责任</h2>
            <p>用户在使用本平台时，应当：</p>
            <ul>
              <li>遵守国家法律法规，不得发布违法、虚假、误导性信息</li>
              <li>对所发布的信息的真实性、准确性负责</li>
              <li>尊重他人权益，不得发布侮辱、诽谤、侵犯他人隐私的内容</li>
              <li>不得利用本平台进行任何商业活动或恶意竞争</li>
            </ul>
          </section>

          <section>
            <h2>第四条 平台免责</h2>
            <p>本平台不对以下情况承担责任：</p>
            <ul>
              <li>用户发布的信息的真实性、准确性、完整性</li>
              <li>因用户发布的信息导致的任何直接或间接损失</li>
              <li>因不可抗力、系统故障、网络中断等原因导致的服务中断或数据丢失</li>
              <li>用户违反本声明或相关法律法规导致的任何后果</li>
              <li>第三方通过本平台发布的信息或链接导致的任何损失</li>
            </ul>
          </section>

          <section>
            <h2>第五条 信息使用</h2>
            <p>本平台上的所有信息仅供参考，不构成任何形式的建议或推荐。用户在做出任何决策前，应当自行核实信息的真实性，并承担相应的风险和责任。</p>
          </section>

          <section>
            <h2>第六条 内容管理</h2>
            <p>本平台保留对用户发布内容的审核、修改、删除的权利。对于违反法律法规或本平台规定的信息，本平台有权立即删除，并保留追究相关责任的权利。</p>
          </section>

          <section>
            <h2>第七条 知识产权</h2>
            <p>本平台的所有内容，包括但不限于文字、图片、标识、软件等，均受知识产权法保护。未经本平台书面许可，任何单位和个人不得擅自使用、复制、传播。</p>
          </section>

          <section>
            <h2>第八条 服务变更</h2>
            <p>本平台有权根据实际情况调整、变更或终止服务，无需事先通知用户。因服务变更导致的任何损失，本平台不承担责任。</p>
          </section>

          <section>
            <h2>第九条 争议解决</h2>
            <p>因本声明引起的任何争议，双方应友好协商解决。协商不成的，任何一方均可向本平台所在地有管辖权的人民法院提起诉讼。</p>
          </section>

          <section>
            <h2>第十条 其他</h2>
            <p>本声明的解释权归本平台所有。本平台有权根据法律法规的变化和业务发展的需要，随时修改本声明。修改后的声明一经发布即生效，用户继续使用本平台即视为接受修改后的声明。</p>
          </section>

          <div class="document-footer">
            <p><strong>最后更新时间：</strong>2024年12月</p>
            <p>如有疑问，请联系平台管理员。</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue'
</script>

<style scoped>
.legal-document {
  max-width: 900px;
  margin: 30px auto;
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.legal-document h1 {
  font-size: 32px;
  color: #333;
  margin-bottom: 30px;
  text-align: center;
  border-bottom: 2px solid #616161;
  padding-bottom: 15px;
}

.document-content {
  line-height: 1.8;
  color: #333;
}

.document-content section {
  margin-bottom: 30px;
}

.document-content h2 {
  font-size: 20px;
  color: #616161;
  margin-bottom: 15px;
  margin-top: 25px;
}

.document-content p {
  margin-bottom: 12px;
  text-align: justify;
}

.document-content ul {
  margin-left: 20px;
  margin-bottom: 15px;
}

.document-content li {
  margin-bottom: 8px;
}

.document-footer {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #eee;
  text-align: center;
  color: #666;
  font-size: 14px;
}

.document-footer p {
  margin-bottom: 8px;
}
</style>


