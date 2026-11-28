'use strict';
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('download-brief').addEventListener('click', () => {
  const brief = `M7 AI Implementation — Implementation Planning Brief\n\nUse this brief for internal planning. Include only information approved for sharing.\n\n1. Business objective\nWhat workflow would you like to improve?\n\n2. People and process\nWho uses the workflow, and where are the current bottlenecks?\n\n3. Systems and knowledge\nWhich approved systems and sources would the implementation need?\n\n4. Infrastructure and data requirements\nWhat hosting, access, data-handling and regulatory requirements apply?\n\n5. Model requirements\nWhat capabilities, deployment constraints and evaluation criteria matter?\n\n6. Human review\nWhich actions require review or approval?\n\n7. Pilot success\nWhat measurable outcome would demonstrate value?\n\n8. Scope and timing\nWho owns the pilot, and what timeline and resources are available?\n`;
  const url = URL.createObjectURL(new Blob([brief], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'M7-Implementation-Planning-Brief.txt';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.getElementById('download-status').textContent = 'Your planning brief is ready. Check your downloads.';
});
