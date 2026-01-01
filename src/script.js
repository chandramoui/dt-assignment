const projectData = {
  "_id": {
    "$oid": "63b64dc9e3b230ebb60a495d"
  },
  "_key": "topic:2085",
  "category": "Course",
  "cid": {
    "$numberDouble": "NaN"
  },
  "commitment": "4 hours",
  "commitment_type": "custom",
  "deadline": "",
  "description": "<p>Have you ever thought, Pareto's Law can be applied to cooking? Your thinking starts when you start thinking beyond your thinking.</p>\n<p>Let's prepare Sandwiches, we will use Pareto&rsquo;s Law. That&rsquo;s an 80-20 approach.<br>80% of the time in researching, and planning and 20% of the time in\nimplementation.</p>\n<p>So for preparing sandwiches, we need vegetables, bread, cheese, butter and much more. So initially we collect all the stuff and then chop the vegetables, grate the cheese, and make a mash of potato. So this all comes in 80% and then comes 20% where we will roast the bread, spread the sauce, place\nthe mash put some cheese, and heat it for a while and our sandwich is ready.</p>\n<p>Similarly while creating any functionality 80% of the time is spent on consequences that might appear, some parameters we have to take care of, the scope of the variable, and some dependent functions, and then 20% comes from\nimplementation.</p>\n<p>Let's start thinking together, and search for how you can get the essence of project management.</p>",
  "faqs": [],
  "globalTags": [],
  "isActive": true,
  "lastposttime": 0,
  "learning_outcomes": [
    "Bare minimum knowledge of project management",
    "4SA Concept",
    "Would be able to handle any project efficiently"
  ],
  "mainPid": 0,
  "postcount": 0,
  "pre_requisites": [
    "An open mind to learn any concept",
    "Thought of Unlearning and Relearning"
  ],
  "project_image": "https://bs-uploads.toptal.io/blackfish-uploads/components/seo/content/og_image_file/og_image/1114276/0413_What_is_a_Technical_Project_Manager_Luke_Social-21e35c2d76465934c0f844c396db762a.png",
  "short_description": "You can learn project management by applying the simple methods of project management. How you can apply project management in each and every step of your deliverables? Let's figure it out together",
  "slug": "2085/technical-project-management",
  "status": "published",
  "tasks": [
    {
      "task_id": 18882,
      "task_title": "Explore the world of management",
      "task_description": "As a project manager, you play an important role in leading a project through initiation, planning, execution, monitoring, controlling and completion. How? Do you want to manage each and every step of your life?",
      "status": "notworkyet",
      "assets": [
        {
          "asset_id": 18883,
          "asset_title": "Technical Project Management",
          "asset_description": "Story of Alignment\r\nScope of Agility\r\nSpecific Accountable \r\nStaggering Approach",
          "asset_content": "https://www.youtube.com/embed/TiMRwri1xJ8",
          "asset_type": "display_asset",
          "asset_content_type": "video"
        },
        {
          "asset_id": 18884,
          "asset_title": "Threadbuild",
          "asset_description": "Watch the video and thread build, and jot out key threads while watching that video.",
          "asset_content": "",
          "asset_type": "input_asset",
          "asset_content_type": "threadbuilder"
        },
        {
          "asset_id": 18885,
          "asset_title": "Structure you pointers",
          "asset_description": "Write a 400-500 word article, from your thread. Publish your understanding, and showcase your learning to the entire world.",
          "asset_content": "",
          "asset_type": "input_asset",
          "asset_content_type": "article"
        },
        {
          "asset_id": 18886,
          "asset_title": "4SA Method",
          "asset_description": "To explore more read more",
          "asset_content": "https://dtthon.deepthought.education/sharer?id=01aa3cff-db8e-8d9d-afc0-1671715937878",
          "asset_type": "display_asset",
          "asset_content_type": "article"
        }
      ]
    }
  ],
  "tid": 2085,
  "timestamp": 1672891849700,
  "title": "Technical Project Management",
  "type": "project",
  "uid": 100,
  "viewcount": 0,
  "publishedAt": 1672893847792
};

function createVideoAsset(asset) {
  const videoElement = document.createElement('div');
  videoElement.className = 'asset-card';

  const embedUrl = asset.asset_content;

  videoElement.innerHTML = `
    <div class="asset-header">
      <span class="asset-type-badge">Video</span>
      <button class="asset-close-btn" onclick="this.closest('.asset-card').style.display='none'">×</button>
    </div>
    <div class="asset-body">
      <h4 class="asset-title">${escapeHtml(asset.asset_title)}</h4>
      <div class="asset-description-section">
        <button class="asset-description-toggle">
          <span class="description-toggle-icon">▶</span>
          Description
        </button>
        <div class="asset-description">
          <p>${escapeHtml(asset.asset_description)}</p>
        </div>
      </div>
      <div class="asset-content">
        <div class="video-container">
          <iframe src="${embedUrl}" allowfullscreen></iframe>
        </div>
      </div>
    </div>
  `;

  const descriptionToggle = videoElement.querySelector('.asset-description-toggle');
  const description = videoElement.querySelector('.asset-description');

  descriptionToggle.addEventListener('click', function() {
    descriptionToggle.classList.toggle('expanded');
    description.classList.toggle('expanded');
  });

  return videoElement;
}

function createArticleAsset(asset) {
  const articleElement = document.createElement('div');
  articleElement.className = 'asset-card';

  articleElement.innerHTML = `
    <div class="asset-header">
      <span class="asset-type-badge">Article</span>
      <button class="asset-close-btn" onclick="this.closest('.asset-card').style.display='none'">×</button>
    </div>
    <div class="asset-body">
      <h4 class="asset-title">${escapeHtml(asset.asset_title)}</h4>
      <div class="asset-description-section">
        <button class="asset-description-toggle">
          <span class="description-toggle-icon">▶</span>
          Description
        </button>
        <div class="asset-description">
          <p>${escapeHtml(asset.asset_description)}</p>
        </div>
      </div>
      <div class="asset-content">
        <a href="${asset.asset_content}" target="_blank" class="article-link-button">Read Article</a>
      </div>
    </div>
  `;

  const descriptionToggle = articleElement.querySelector('.asset-description-toggle');
  const description = articleElement.querySelector('.asset-description');

  descriptionToggle.addEventListener('click', function() {
    descriptionToggle.classList.toggle('expanded');
    description.classList.toggle('expanded');
  });

  return articleElement;
}

function createThreadbuilderAsset(asset) {
  const threadbuilderElement = document.createElement('div');
  threadbuilderElement.className = 'asset-card';

  threadbuilderElement.innerHTML = `
    <div class="asset-header">
      <span class="asset-type-badge">Threadbuilder</span>
      <button class="asset-close-btn" onclick="this.closest('.asset-card').style.display='none'">×</button>
    </div>
    <div class="asset-body">
      <h4 class="asset-title">${escapeHtml(asset.asset_title)}</h4>
      <div class="asset-description-section">
        <button class="asset-description-toggle">
          <span class="description-toggle-icon">▶</span>
          Description
        </button>
        <div class="asset-description">
          <p>${escapeHtml(asset.asset_description)}</p>
        </div>
      </div>
      <div class="asset-content">
        <div class="threadbuilder-placeholder">
          Create your thread here
        </div>
      </div>
    </div>
  `;

  const descriptionToggle = threadbuilderElement.querySelector('.asset-description-toggle');
  const description = threadbuilderElement.querySelector('.asset-description');

  descriptionToggle.addEventListener('click', function() {
    descriptionToggle.classList.toggle('expanded');
    description.classList.toggle('expanded');
  });

  return threadbuilderElement;
}

function createAssetCard(asset) {
  switch (asset.asset_content_type) {
    case 'video':
      return createVideoAsset(asset);
    case 'article':
      return createArticleAsset(asset);
    case 'threadbuilder':
      return createThreadbuilderAsset(asset);
    default:
      return createArticleAsset(asset);
  }
}

function createTaskCard(task, taskIndex) {
  const taskCard = document.createElement('div');
  taskCard.className = 'task-card';

  const taskNumber = taskIndex + 1;
  const sanitizedTaskTitle = escapeHtml(task.task_title);
  const sanitizedTaskDescription = escapeHtml(task.task_description);

  taskCard.innerHTML = `
    <div class="task-header">
      <div class="task-title-section">
        <span class="task-number">${taskNumber}</span>
        <div class="task-info">
          <h3>${sanitizedTaskTitle}</h3>
          <p>${sanitizedTaskDescription}</p>
        </div>
      </div>
      <div class="task-toggle-icon">▼</div>
    </div>
    <div class="task-content">
      <div class="assets-grid" id="task-assets-${task.task_id}"></div>
    </div>
  `;

  const taskHeader = taskCard.querySelector('.task-header');
  const taskContent = taskCard.querySelector('.task-content');
  const assetsGrid = taskCard.querySelector(`#task-assets-${task.task_id}`);

  if (task.assets && task.assets.length > 0) {
    task.assets.forEach(asset => {
      const assetCard = createAssetCard(asset);
      assetsGrid.appendChild(assetCard);
    });
  } else {
    assetsGrid.innerHTML = '<div class="no-assets-message">No assets available for this task</div>';
  }

  taskHeader.addEventListener('click', function() {
    taskHeader.classList.toggle('expanded');
    taskContent.classList.toggle('expanded');
  });

  return taskCard;
}

function createProjectHeader(project) {
  const headerContainer = document.createElement('div');

  headerContainer.innerHTML = `
    <div class="project-header">
      ${project.title}
    </div>
    <div class="project-title-section">
      <div class="project-title-icon">D</div>
      <div class="project-title-content">
        <h1>DEEP THOUGHT</h1>
        <p>${escapeHtml(project.short_description)}</p>
      </div>
    </div>
  `;

  return headerContainer;
}

function createTasksContainer(project) {
  const tasksContainer = document.createElement('div');
  tasksContainer.className = 'tasks-container';

  if (project.tasks && project.tasks.length > 0) {
    project.tasks.forEach((task, index) => {
      const taskCard = createTaskCard(task, index);
      tasksContainer.appendChild(taskCard);
    });
  } else {
    tasksContainer.innerHTML = '<div class="no-assets-message">No tasks available for this project</div>';
  }

  return tasksContainer;
}

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderProject(project) {
  const projectContainer = document.getElementById('projectContainer');

  const projectHeader = createProjectHeader(project);
  projectContainer.appendChild(projectHeader);

  const tasksContainer = createTasksContainer(project);
  projectContainer.appendChild(tasksContainer);
}

document.addEventListener('DOMContentLoaded', function() {
  renderProject(projectData);
});
