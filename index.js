document.addEventListener('DOMContentLoaded', () => {
    // --- STATE VARIABLES ---
    let currentStep = 1;
    let userData = {
        name: 'example name',
        email: 'example email',
        features: {
            savings: true,
            ai: true,
            planning: true,
            safe: true,
            insights: true,
            score: true
        }
    };

    // --- DOM ELEMENT REFERENCES ---
    // Onboarding Views & Container
    const onboardingContainer = document.getElementById('onboarding-container');
    const dashboardContainer = document.getElementById('dashboard-container');
    
    // Onboarding steps views
    const step1View = document.getElementById('step-1-view');
    const step2View = document.getElementById('step-2-view');
    const step3View = document.getElementById('step-3-view');
    
    // Onboarding Indicators
    const indStep1 = document.getElementById('ind-step-1');
    const indStep2 = document.getElementById('ind-step-2');
    const indStep3 = document.getElementById('ind-step-3');
    
    // Onboarding Buttons / Forms
    const btnWelcomeNext = document.getElementById('btn-welcome-next');
    const btnFeaturesBack = document.getElementById('btn-features-back');
    const btnFeaturesNext = document.getElementById('btn-features-next');
    const btnAccountBack = document.getElementById('btn-account-back');
    const signupForm = document.getElementById('signup-form');

    // Sidebar Feature Cards (Onboarding Left)
    const sidebarFeatureCards = document.querySelectorAll('.sidebar .feature-card');

    // Checkboxes in Step 2
    const featureCheckboxes = {
        savings: document.getElementById('chk-savings'),
        ai: document.getElementById('chk-ai'),
        planning: document.getElementById('chk-planning'),
        safe: document.getElementById('chk-safe'),
        insights: document.getElementById('chk-insights'),
        score: document.getElementById('chk-score')
    };

    // Onboarding Inputs & Errors
    const inputName = document.getElementById('reg-name');
    const inputEmail = document.getElementById('reg-email');
    const inputPassword = document.getElementById('reg-password');
    const checkTerms = document.getElementById('terms-checkbox');
    const errorName = document.getElementById('name-error');
    const errorEmail = document.getElementById('email-error');
    const errorPassword = document.getElementById('password-error');

    // --- REDESIGNED DASHBOARD TAB NAVIGATION ---
    const navItems = {
        home: document.getElementById('nav-home'),
        insights: document.getElementById('nav-insights'),
        ai: document.getElementById('nav-ai'),
        daily: document.getElementById('nav-daily'),
        safe: document.getElementById('nav-safe'),
        savings: document.getElementById('nav-savings'),
        settings: document.getElementById('nav-settings')
    };

    const workspaceViews = {
        home: document.getElementById('view-home'),
        insights: document.getElementById('view-insights'),
        ai: document.getElementById('view-ai'),
        daily: document.getElementById('view-daily'),
        safe: document.getElementById('view-safe'),
        savings: document.getElementById('view-savings'),
        settings: document.getElementById('view-settings')
    };

    // --- TAB SWITCHER LOGIC ---
    function switchTab(tabKey) {
        // Remove active class from all nav items
        Object.values(navItems).forEach(item => {
            if (item) item.classList.remove('active');
        });
        // Hide all workspace views
        Object.values(workspaceViews).forEach(view => {
            if (view) view.classList.remove('active');
        });

        // Set active class on target nav item and view
        if (navItems[tabKey]) navItems[tabKey].classList.add('active');
        if (workspaceViews[tabKey]) workspaceViews[tabKey].classList.add('active');

        // Scroll main workspace to top
        const workspaceMain = document.querySelector('.dash-main-workspace');
        if (workspaceMain) workspaceMain.scrollTop = 0;

        // Trigger insights animation if insights tab is active
        if (tabKey === 'insights') {
            animateInsightsTab();
        }

        // Trigger safe animation if safe tab is active
        if (tabKey === 'safe') {
            animateSafeTab();
        }
    }

    // Attach click listeners to sidebar links
    Object.keys(navItems).forEach(key => {
        const item = navItems[key];
        if (item) {
            item.addEventListener('click', () => {
                switchTab(key);
            });
        }
    });

    // --- ONBOARDING STEP NAVIGATION ---
    function updateStepView() {
        step1View.classList.remove('active');
        step2View.classList.remove('active');
        step3View.classList.remove('active');

        indStep1.classList.remove('active');
        indStep2.classList.remove('active');
        indStep3.classList.remove('active');

        if (currentStep === 1) {
            step1View.classList.add('active');
            indStep1.classList.add('active');
        } else if (currentStep === 2) {
            step2View.classList.add('active');
            indStep1.classList.add('active');
            indStep2.classList.add('active');
        } else if (currentStep === 3) {
            step3View.classList.add('active');
            indStep1.classList.add('active');
            indStep2.classList.add('active');
            indStep3.classList.add('active');
        }
    }

    btnWelcomeNext.addEventListener('click', () => { currentStep = 2; updateStepView(); });
    btnFeaturesBack.addEventListener('click', () => { currentStep = 1; updateStepView(); });
    btnFeaturesNext.addEventListener('click', () => { currentStep = 3; updateStepView(); });
    btnAccountBack.addEventListener('click', () => { currentStep = 2; updateStepView(); });

    // --- FEATURE SELECTION CARD SYNCING ---
    Object.keys(featureCheckboxes).forEach(key => {
        const checkbox = featureCheckboxes[key];
        const card = checkbox.closest('.select-feature-card');
        
        checkbox.addEventListener('change', () => {
            userData.features[key] = checkbox.checked;
            
            if (checkbox.checked) {
                card.classList.add('checked');
            } else {
                card.classList.remove('checked');
            }
            syncSidebarCardOpacity(key, checkbox.checked);
        });
    });

    function syncSidebarCardOpacity(featureKey, isEnabled) {
        sidebarFeatureCards.forEach(card => {
            if (card.dataset.feature === featureKey) {
                if (isEnabled) {
                    card.style.opacity = '1';
                    card.style.pointerEvents = 'auto';
                } else {
                    card.style.opacity = '0.35';
                    card.style.pointerEvents = 'none';
                }
            }
        });
    }

    // Direct clicks on left onboarding features grid
    sidebarFeatureCards.forEach(card => {
        card.addEventListener('click', () => {
            if (currentStep === 2) {
                const featureKey = card.dataset.feature;
                const checkbox = featureCheckboxes[featureKey];
                if (checkbox) {
                    checkbox.checked = !checkbox.checked;
                    checkbox.dispatchEvent(new Event('change'));
                }
            }
        });
    });

    // --- ONBOARDING FORM VALIDATION ---
    function validateField(input, validationFn, errorEl, errorMsg) {
        if (!input) return false;
        const value = input.value.trim();
        const isValid = validationFn(value);
        if (isValid) {
            input.classList.add('valid');
            input.classList.remove('invalid');
            errorEl.textContent = '';
        } else {
            input.classList.add('invalid');
            input.classList.remove('valid');
            errorEl.textContent = errorMsg;
        }
        return isValid;
    }

    if (inputName) {
        inputName.addEventListener('input', () => {
            validateField(inputName, (val) => val.length >= 2, errorName, 'Name must be at least 2 characters long.');
        });
    }

    if (inputEmail) {
        inputEmail.addEventListener('input', () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            validateField(inputEmail, (val) => emailRegex.test(val), errorEmail, 'Please enter a valid email address.');
        });
    }

    if (inputPassword) {
        inputPassword.addEventListener('input', () => {
            validateField(inputPassword, (val) => val.length >= 6, errorPassword, 'Password must be at least 6 characters.');
        });
    }

    function validateForm() {
        const isNameValid = validateField(inputName, (val) => val.length >= 2, errorName, 'Name must be at least 2 characters long.');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isEmailValid = validateField(inputEmail, (val) => emailRegex.test(val), errorEmail, 'Please enter a valid email address.');
        const isPasswordValid = validateField(inputPassword, (val) => val.length >= 6, errorPassword, 'Password must be at least 6 characters.');
        
        let isTermsValid = checkTerms.checked;
        if (!isTermsValid) {
            showToast('You must agree to the Terms of Service.', 'warning');
        }

        return isNameValid && isEmailValid && isPasswordValid && isTermsValid;
    }

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateForm()) {
            userData.name = inputName.value.trim();
            userData.email = inputEmail.value.trim();
            transitionToDashboard();
        }
    });

    // --- TRANSITION TO DASHBOARD ---
    function transitionToDashboard() {
        onboardingContainer.style.transition = 'opacity 0.4s ease';
        onboardingContainer.style.opacity = '0';
        
        setTimeout(() => {
            onboardingContainer.style.display = 'none';
            setupDashboardData();
            
            dashboardContainer.style.display = 'grid';
            dashboardContainer.style.opacity = '0';
            dashboardContainer.offsetHeight; // force repaint
            
            dashboardContainer.style.transition = 'opacity 0.6s ease';
            dashboardContainer.style.opacity = '1';
            
            switchTab('home');
            animateDashboardScore();

            // Show successful onboarding toast
            showToast(`Welcome, ${userData.name.split(' ')[0]}! Your workspace has been created.`, 'success');
        }, 400);
    }

    function setupDashboardData() {
        const firstName = userData.name.split(' ')[0];
        
        // Update header greeting & sidebar profile name
        document.getElementById('dash-greeting-text').textContent = `Good morning, ${firstName}`;
        document.getElementById('sidebar-profile-name').textContent = firstName;
        
        // Settings page details
        document.getElementById('settings-email').textContent = userData.email;

        // User initials badges
        let initials = '';
        const nameParts = userData.name.trim().split(' ');
        if (nameParts.length > 0 && nameParts[0][0]) initials += nameParts[0][0].toUpperCase();
        if (nameParts.length > 1 && nameParts[1][0]) initials += nameParts[1][0].toUpperCase();
        initials = initials || 'ME';

        document.querySelector('.dash-sidebar-footer .sidebar-avatar').textContent = initials;
        document.getElementById('header-avatar-initials').textContent = initials;

        // Update placeholder user name in Finora chat
        const namePlaceholders = document.querySelectorAll('.user-placeholder-name');
        namePlaceholders.forEach(el => el.textContent = firstName);

        // Dynamic date calculation
        const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
        const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
        const now = new Date();
        const dateString = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
        document.getElementById('dash-header-date').textContent = dateString;

        // Sync sidebar active links based on features selected in Step 2 onboarding
        toggleSidebarNavItemVisibility('savings', 'nav-savings');
        toggleSidebarNavItemVisibility('ai', 'nav-ai');
        toggleSidebarNavItemVisibility('planning', 'nav-daily');
        toggleSidebarNavItemVisibility('safe', 'nav-safe');
        toggleSidebarNavItemVisibility('insights', 'nav-insights');
        toggleSidebarNavItemVisibility('score', 'home-card-score');

        // Sync home screen card shortcuts visibility based on step 2 settings
        toggleSidebarNavItemVisibility('savings', 'shortcut-savings');
        toggleSidebarNavItemVisibility('safe', 'shortcut-safe');
        toggleSidebarNavItemVisibility('insights', 'shortcut-insights');

        // Sync initial Safe Sense UI with state
        updateSafeSenseUI(false);
    }

    function toggleSidebarNavItemVisibility(featureKey, elementId) {
        const el = document.getElementById(elementId);
        if (el) {
            if (userData.features[featureKey]) {
                el.style.display = el.tagName === 'BUTTON' ? 'flex' : 'block';
            } else {
                el.style.display = 'none';
            }
        }
    }

    // --- SCORE PROGRESS SEGMENTS ANIMATION ---
    function animateDashboardScore() {
        if (!userData.features.score) return;

        const targetScore = 82;
        let currentScore = 0;
        const scoreText = document.getElementById('home-score-number');
        const duration = 1200;
        const startTime = performance.now();
        
        // Numerical counter
        function countUp(timestamp) {
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = progress * (2 - progress);
            
            currentScore = Math.floor(ease * targetScore);
            scoreText.textContent = currentScore;
            
            if (progress < 1) {
                requestAnimationFrame(countUp);
            } else {
                scoreText.textContent = targetScore;
            }
        }
        requestAnimationFrame(countUp);

        // Segment bars lighting animation
        const segments = document.querySelectorAll('.score-bar-segments .segment');
        segments.forEach((seg, idx) => {
            seg.classList.remove('filled');
            if (idx < 4) { // match screenshot: 4 out of 6 segments filled
                setTimeout(() => {
                    seg.classList.add('filled');
                }, idx * 250);
            }
        });
    }

    // --- REDIRECT HOOKS & SHORTCUT CLICKS ---
    // Header Ask Finora Button click -> go to AI Coach
    document.getElementById('btn-header-ask-muni').addEventListener('click', () => {
        switchTab('ai');
    });

    // Home shortcuts clicks -> redirect to detailed tabs
    document.getElementById('shortcut-savings').addEventListener('click', () => switchTab('savings'));
    document.getElementById('shortcut-safe').addEventListener('click', () => switchTab('safe'));
    document.getElementById('shortcut-insights').addEventListener('click', () => switchTab('insights'));

    // --- AI COACH FINORA SIMULATOR ---
    const chatBox = document.getElementById('chat-box');
    const chatInputForm = document.getElementById('chat-input-form');
    const chatUserMessage = document.getElementById('chat-user-message');
    const chatSuggestions = document.querySelectorAll('.suggestion-tag');

    chatInputForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = chatUserMessage.value.trim();
        if (!msg) return;
        
        appendChatMessage(msg, 'user');
        chatUserMessage.value = '';
        simulateFinoraResponse(msg);
    });

    chatSuggestions.forEach(tag => {
        tag.addEventListener('click', () => {
            const prompt = tag.dataset.prompt;
            appendChatMessage(prompt, 'user');
            simulateFinoraResponse(prompt);
        });
    });

    function appendChatMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender);
        
        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        contentDiv.innerHTML = text;
        
        const timeSpan = document.createElement('span');
        timeSpan.classList.add('message-time');
        timeSpan.textContent = 'Just now';
        
        msgDiv.appendChild(contentDiv);
        msgDiv.appendChild(timeSpan);
        chatBox.appendChild(msgDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function simulateFinoraResponse(userMsg) {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('message', 'bot');
        typingDiv.innerHTML = `<div class="message-content" style="font-style: italic; color: var(--text-muted);">Finora is typing...</div>`;
        chatBox.appendChild(typingDiv);
        chatBox.scrollTop = chatBox.scrollHeight;

        const query = userMsg.toLowerCase();
        let response = '';

        if (query.includes('subscription') || query.includes('cost') || query.includes('netflix')) {
            response = `I see **3 active subscriptions** billed to your primary card: Netflix (₹499), Spotify (₹119), and Gym Membership (₹1,500). <br><br>💡 **Recommendation**: You haven't accessed your Netflix account in 18 days. Consider pausing it to save ₹499 this month.`;
        } else if (query.includes('score') || query.includes('improve') || query.includes('health')) {
            response = `Your **Sense Score is 82/100 (Excellent)**, which places you in the top 15% of users. <br><br>To reach the 90+ "Master" tier: <br>1. Set aside ₹2,000 more in your emergency buffer.<br>2. Keep dining out under 15% of income.<br>3. Automate savings targets.`;
        } else if (query.includes('emergency') || query.includes('safe') || query.includes('plan')) {
            response = `Your **Emergency Fund is at 80% (₹40,000 / ₹50,000)**. Very disciplined! <br><br>I recommend setting up a weekly transfers check of ₹1,000. This will ensure your emergency shield is fully funded by October.`;
        } else {
            response = `That is a helpful question, ${userData.name.split(' ')[0]}! <br><br>Looking at your balance of **₹48,500**, I recommend keeping your fixed obligations (Rent, Bills) under **50% of monthly income** and committing **20% to savings goals**. What goal would you like to review next?`;
        }

        setTimeout(() => {
            typingDiv.remove();
            appendChatMessage(response, 'bot');
        }, 1200);
    }

    // --- SAVINGS GOALS (VIEW 6 INTERACTIVE ELEMENTS) ---
    const btnAddGoalV2 = document.getElementById('btn-add-savings-goal-v2');
    const addGoalFormV2 = document.getElementById('add-goal-form-v2');
    const btnCancelGoalV2 = document.getElementById('btn-cancel-goal-v2');
    const goalsListV2 = document.getElementById('savings-goals-list-v2');

    btnAddGoalV2.addEventListener('click', () => {
        addGoalFormV2.style.display = addGoalFormV2.style.display === 'none' ? 'flex' : 'none';
        if (addGoalFormV2.style.display === 'flex') {
            document.getElementById('new-goal-name-v2').focus();
        }
    });

    btnCancelGoalV2.addEventListener('click', () => {
        addGoalFormV2.reset();
        addGoalFormV2.style.display = 'none';
    });

    addGoalFormV2.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('new-goal-name-v2').value.trim();
        const target = parseFloat(document.getElementById('new-goal-target-v2').value);
        const dateInput = document.getElementById('new-goal-date-v2').value;
        
        if (!name || isNaN(target) || !dateInput) return;

        const dateParts = dateInput.split('-');
        const dateObj = new Date(dateParts[0], dateParts[1] - 1);
        const dateString = dateObj.toLocaleString('en-US', { month: 'short', year: 'numeric' });
        const formattedTarget = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(target);

        const goalItem = document.createElement('div');
        goalItem.classList.add('savings-goal-item');
        goalItem.style.animation = 'fadeInUp 0.3s ease-out forwards';
        goalItem.innerHTML = `
            <div class="goal-meta" style="font-size: 0.95rem;">
                <span class="goal-name">⭐ ${name}</span>
                <span class="goal-numbers">₹0 / ${formattedTarget}</span>
            </div>
            <div class="goal-progress-bar-bg" style="height: 6px; margin: 10px 0;">
                <div class="goal-progress-bar-fill" style="width: 0%;"></div>
            </div>
            <div class="goal-footer" style="font-size: 0.75rem;">
                <span>0% completed</span>
                <span class="target-date">By ${dateString}</span>
            </div>
        `;

        goalsListV2.appendChild(goalItem);
        addGoalFormV2.reset();
        addGoalFormV2.style.display = 'none';

        // Increment Sense Score and show toast notification
        showToast(`Savings goal "${name}" added! +2 Sense Score`, 'success');
        updateSenseScore(2);
    });

    // --- TIMELINE INTERACTIVITY (DAILY VIEW 4) ---
    const timelineList = document.querySelector('.timeline-list');
    if (timelineList) {
        timelineList.addEventListener('change', (e) => {
            if (e.target && e.target.classList.contains('task-checkbox')) {
                const item = e.target.closest('.timeline-item');
                if (item) {
                    if (e.target.checked) {
                        item.style.backgroundColor = 'rgba(14, 180, 156, 0.02)';
                        updateSenseScore(2);
                        showToast('Task completed! +2 Sense Score', 'success');

                        // Check if all tasks are completed
                        const totalTasks = timelineList.querySelectorAll('.task-checkbox').length;
                        const completedTasks = timelineList.querySelectorAll('.task-checkbox:checked').length;
                        if (totalTasks === completedTasks) {
                            setTimeout(() => {
                                updateSenseScore(5);
                                showToast('🏆 Achievement: All daily checklist tasks completed! +5 Bonus Score', 'success');
                            }, 500);
                        }
                    } else {
                        item.style.backgroundColor = 'rgba(255, 255, 255, 0.015)';
                        updateSenseScore(-2);
                        showToast('Task unchecked. -2 Sense Score', 'warning');
                    }
                }
            }
        });
    }

    // --- DAILY TIMELINE TASK ADDER ---
    const btnAddDailyTask = document.getElementById('btn-add-daily-task');
    const addDailyTaskForm = document.getElementById('add-daily-task-form');
    const btnCancelTask = document.getElementById('btn-cancel-task');
    const dailyTimelineList = document.getElementById('daily-timeline-list');

    if (btnAddDailyTask && addDailyTaskForm) {
        btnAddDailyTask.addEventListener('click', () => {
            addDailyTaskForm.style.display = addDailyTaskForm.style.display === 'none' ? 'flex' : 'none';
            if (addDailyTaskForm.style.display === 'flex') {
                document.getElementById('new-task-title').focus();
            }
        });
    }

    if (btnCancelTask && addDailyTaskForm) {
        btnCancelTask.addEventListener('click', () => {
            addDailyTaskForm.reset();
            addDailyTaskForm.style.display = 'none';
        });
    }

    if (addDailyTaskForm && dailyTimelineList) {
        addDailyTaskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('new-task-title').value.trim();
            const time = document.getElementById('new-task-time').value.trim();
            
            if (!title || !time) return;

            const taskItem = document.createElement('label');
            taskItem.classList.add('timeline-item');
            taskItem.style.animation = 'fadeInUp 0.3s ease-out forwards';
            taskItem.innerHTML = `
                <input type="checkbox" class="task-checkbox">
                <span class="custom-checkbox small"></span>
                <div class="task-detail">
                    <span class="task-time">${time}</span>
                    <span class="task-title">${title}</span>
                </div>
            `;

            dailyTimelineList.appendChild(taskItem);
            addDailyTaskForm.reset();
            addDailyTaskForm.style.display = 'none';
            showToast(`Task "${title}" added to checklist.`, 'info');
        });
    }

    // --- LOGOUT / APP WORKSPACE RESET ---
    const btnLogoutV2 = document.getElementById('btn-logout-v2');
    if (btnLogoutV2) {
        btnLogoutV2.addEventListener('click', () => {
            if (confirm('Are you sure you want to log out and reset your Money Sense workspace?')) {
                // Reset wizard step
                currentStep = 1;
                updateStepView();
                
                // Clear forms
                signupForm.reset();
                addGoalFormV2.reset();

                // Reset savings goal list
                goalsListV2.innerHTML = `
                    <div class="savings-goal-item" style="padding: 16px;">
                        <div class="goal-meta" style="font-size: 0.95rem;">
                            <span class="goal-name">🏖️ Holiday Fund</span>
                            <span class="goal-numbers">₹62,000 / ₹1,00,000</span>
                        </div>
                        <div class="goal-progress-bar-bg" style="height: 8px; margin: 10px 0;">
                            <div class="goal-progress-bar-fill" style="width: 62%;"></div>
                        </div>
                        <div class="goal-footer" style="font-size: 0.8rem;">
                            <span>62% completed</span>
                            <span class="target-date">Dec 2026</span>
                        </div>
                    </div>
                    <div class="savings-goal-item" style="padding: 16px;">
                        <div class="goal-meta" style="font-size: 0.95rem;">
                            <span class="goal-name">🛡️ Emergency Fund</span>
                            <span class="goal-numbers">₹40,000 / ₹50,000</span>
                        </div>
                        <div class="goal-progress-bar-bg" style="height: 8px; margin: 10px 0;">
                            <div class="goal-progress-bar-fill" style="width: 80%;"></div>
                        </div>
                        <div class="goal-footer" style="font-size: 0.8rem;">
                            <span>80% completed</span>
                            <span class="target-date">Oct 2026</span>
                        </div>
                    </div>
                `;

                // Reset chat
                chatBox.innerHTML = `
                    <div class="message bot">
                        <div class="message-content">
                            Hello <span class="user-placeholder-name">example name</span>! I'm Finora, your personal financial advisor. I've analyzed your onboarding settings.
                            <br><br>
                            Based on your selection, I recommend setting up a small recurring emergency buffer. What's on your mind today?
                        </div>
                        <span class="message-time">Just now</span>
                    </div>
                `;

                // Hide dashboard, show onboarding
                dashboardContainer.style.display = 'none';
                onboardingContainer.style.display = 'grid';
                onboardingContainer.style.opacity = '1';
            }
        });
    }

    // --- INSIGHTS ENTRANCE ANIMATIONS ---
    const insightsSpentFill = document.getElementById('insights-spent-progress-fill');
    const categoryFills = document.querySelectorAll('.category-bar-fill-v2');
    const trendFills = document.querySelectorAll('.trend-bar-fill-v2');

    // Store target values and reset to 0 initially
    if (insightsSpentFill) {
        insightsSpentFill.dataset.targetWidth = insightsSpentFill.style.width || '48%';
        insightsSpentFill.style.width = '0%';
    }
    categoryFills.forEach(fill => {
        fill.dataset.targetWidth = fill.style.width;
        fill.style.width = '0%';
    });
    trendFills.forEach(fill => {
        fill.dataset.targetHeight = fill.style.height;
        fill.style.height = '0%';
    });

    function animateInsightsTab() {
        // Reset to 0 first to allow re-animation on tab re-entry
        if (insightsSpentFill) insightsSpentFill.style.width = '0%';
        categoryFills.forEach(fill => fill.style.width = '0%');
        trendFills.forEach(fill => fill.style.height = '0%');

        // Force a reflow
        if (insightsSpentFill) insightsSpentFill.offsetHeight;
        if (categoryFills.length > 0) categoryFills[0].offsetHeight;
        if (trendFills.length > 0) trendFills[0].offsetHeight;

        // Apply target sizes with tiny delays for a premium staggered feeling
        setTimeout(() => {
            if (insightsSpentFill) {
                insightsSpentFill.style.width = insightsSpentFill.dataset.targetWidth;
            }
            categoryFills.forEach((fill, idx) => {
                setTimeout(() => {
                    fill.style.width = fill.dataset.targetWidth;
                }, idx * 50);
            });
            trendFills.forEach((fill, idx) => {
                setTimeout(() => {
                    fill.style.height = fill.dataset.targetHeight;
                }, idx * 75);
            });
        }, 50);
    }

    // --- SAFE SENSE STATE & INTERACTIONS ---
    let safeSenseState = {
        balance: 35000,
        goal: 60000,
        coverage: 3.2,
        interest: 4.5,
        lastDepositAmount: 5000,
        lastDepositDate: 'May 28'
    };

    const safeProgressFill = document.querySelector('.safe-progress-bar-fill');
    if (safeProgressFill) {
        safeProgressFill.dataset.targetWidth = safeProgressFill.style.width || '58%';
        safeProgressFill.style.width = '0%';
    }

    function updateSafeSenseUI(animate = true) {
        const balanceEl = document.querySelector('.safe-card-value');
        const goalEl = document.querySelector('.safe-goal-text');
        const pctEl = document.querySelector('.safe-pct-text');
        const fillEl = document.querySelector('.safe-progress-bar-fill');
        const coverageEl = document.querySelector('.safe-sub-card-value');
        const lastDepositEl = document.querySelector('.safe-row-value');

        if (!balanceEl) return;

        // Calculate percentage
        const pct = Math.round((safeSenseState.balance / safeSenseState.goal) * 100);

        // Update text
        balanceEl.textContent = `₹${safeSenseState.balance.toLocaleString('en-IN')}`;
        if (goalEl) goalEl.textContent = `Goal ₹${safeSenseState.goal.toLocaleString('en-IN')}`;
        if (pctEl) pctEl.textContent = `${pct}%`;
        
        // Update coverage (assuming monthly expenses of around 11000)
        const monthlyExpense = 11000;
        const newCoverage = (safeSenseState.balance / monthlyExpense).toFixed(1);
        if (coverageEl) coverageEl.textContent = newCoverage;

        // Last deposit
        if (lastDepositEl) {
            lastDepositEl.textContent = `₹${safeSenseState.lastDepositAmount.toLocaleString('en-IN')} on ${safeSenseState.lastDepositDate}`;
        }

        // Update progress bar
        if (fillEl) {
            fillEl.dataset.targetWidth = `${pct}%`;
            if (animate) {
                fillEl.style.width = '0%';
                fillEl.offsetHeight; // reflow
                setTimeout(() => {
                    fillEl.style.width = `${pct}%`;
                }, 50);
            } else {
                fillEl.style.width = `${pct}%`;
            }
        }
        
        // Also update home screen shortcut label if it exists!
        const shortcutSafeSpan = document.querySelector('#shortcut-safe span');
        if (shortcutSafeSpan) {
            shortcutSafeSpan.textContent = `Protected - ₹${safeSenseState.balance.toLocaleString('en-IN')}`;
        }
    }

    function animateSafeTab() {
        if (safeProgressFill) {
            safeProgressFill.style.width = '0%';
            safeProgressFill.offsetHeight; // force reflow
            setTimeout(() => {
                safeProgressFill.style.width = safeProgressFill.dataset.targetWidth;
            }, 50);
        }
    }

    const btnSafeAddFunds = document.getElementById('btn-safe-add-funds');
    if (btnSafeAddFunds) {
        btnSafeAddFunds.addEventListener('click', () => {
            const amountInput = prompt('Enter the amount to add to your Emergency Fund (₹):', '5000');
            if (amountInput === null) return; // cancel
            const amount = parseFloat(amountInput);
            if (isNaN(amount) || amount <= 0) {
                alert('Please enter a valid positive number.');
                return;
            }

            safeSenseState.balance += amount;
            safeSenseState.lastDepositAmount = amount;
            
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const now = new Date();
            safeSenseState.lastDepositDate = `${months[now.getMonth()]} ${now.getDate()}`;

            updateSafeSenseUI(true);
        });
    }

    const btnSafeEmergencyAccess = document.getElementById('btn-safe-emergency-access');
    if (btnSafeEmergencyAccess) {
        btnSafeEmergencyAccess.addEventListener('click', () => {
            const confirmAccess = confirm('⚠️ WARNING: You are requesting emergency access to your locked fund. This action is tracked and should only be used for genuine financial emergencies. Do you want to proceed?');
            if (!confirmAccess) return;

            const amountInput = prompt(`Enter the amount you need to withdraw (Max ₹${safeSenseState.balance.toLocaleString('en-IN')}):`);
            if (amountInput === null) return; // cancel
            const amount = parseFloat(amountInput);
            if (isNaN(amount) || amount <= 0) {
                alert('Please enter a valid positive number.');
                return;
            }

            if (amount > safeSenseState.balance) {
                alert('Insufficient funds in your Emergency Fund.');
                return;
            }

            safeSenseState.balance -= amount;
            alert(`⚠️ Emergency withdrawal of ₹${amount.toLocaleString('en-IN')} processed successfully.`);
            updateSafeSenseUI(true);
            showToast(`Emergency withdrawal of ₹${amount.toLocaleString('en-IN')} processed.`, 'warning');
        });
    }

    // --- SENSE SCORE & TOAST SYSTEM UTILITIES ---
    let senseScore = 82;

    function updateSenseScore(pointsChange) {
        if (!userData.features.score) return;

        const scoreText = document.getElementById('home-score-number');
        if (!scoreText) return;

        const oldScore = senseScore;
        senseScore = Math.max(0, Math.min(100, senseScore + pointsChange));
        
        if (oldScore === senseScore) return;

        // Animate counter
        const duration = 500;
        const startTime = performance.now();
        
        function updateCounter(timestamp) {
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = progress * (2 - progress);
            const currentVal = Math.floor(oldScore + ease * (senseScore - oldScore));
            
            scoreText.textContent = currentVal;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                scoreText.textContent = senseScore;
            }
        }
        requestAnimationFrame(updateCounter);

        // Update segment bars
        const segments = document.querySelectorAll('.score-bar-segments .segment');
        const filledCount = Math.floor((senseScore / 100) * 6);
        segments.forEach((seg, idx) => {
            if (idx < filledCount) {
                seg.classList.add('filled');
            } else {
                seg.classList.remove('filled');
            }
        });
        
        // Update evaluations text
        const evalText = document.querySelector('.score-evaluation');
        if (evalText) {
            if (senseScore >= 90) {
                evalText.textContent = 'Master — top 5% of users';
            } else if (senseScore >= 80) {
                evalText.textContent = 'Excellent — top 15% of users';
            } else if (senseScore >= 60) {
                evalText.textContent = 'Good — average user level';
            } else {
                evalText.textContent = 'Needs Focus — consider coaching suggestions';
            }
        }
    }

    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast-item toast-${type}`;
        
        let icon = '✨';
        if (type === 'success') icon = '✅';
        if (type === 'warning') icon = '⚠️';
        if (type === 'info') icon = 'ℹ️';

        toast.innerHTML = `
            <div class="toast-icon">${icon}</div>
            <div class="toast-message">${message}</div>
        `;
        
        container.appendChild(toast);
        
        // Remove toast after 4 seconds
        setTimeout(() => {
            toast.style.animation = 'fadeOutToast 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 4000);
    }

});
