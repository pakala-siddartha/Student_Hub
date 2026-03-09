document.addEventListener("DOMContentLoaded", () => {
    const tweetBox = document.querySelector(".tweet-box textarea");
    const tweetButton = document.querySelector(".tweet-box button");
    const tweetFeed = document.querySelector(".main-feed");
    const filterInput = document.querySelector("#hashtag-filter");
  
    // Load tweets from localStorage on page load
    loadTweetsFromLocalStorage();
  
    // Handle Tweet Posting
    tweetButton.addEventListener("click", () => {
      const tweetText = tweetBox.value.trim();
      if (tweetText.length === 0) {
        alert("Tweet cannot be empty!");
        return;
      }
  
      // Create tweet object
      const newTweet = {
        content: tweetText,
        timestamp: new Date().toLocaleTimeString(),
      };
  
      // Store the tweet in local storage
      const tweets = getTweetsFromLocalStorage();
      tweets.push(newTweet);
      saveTweetsToLocalStorage(tweets);
  
      // Display the tweet
      displayTweet(newTweet);
  
      tweetBox.value = "";
    });
  
    // Function to display a tweet on the feed
    function displayTweet(tweet) {
      const newTweet = document.createElement("div");
      newTweet.classList.add("tweet");
  
      newTweet.innerHTML = `
        <img src="https://via.placeholder.com/50" alt="User">
        <div class="tweet-content">
          <h4>You <span>@you · ${tweet.timestamp}</span></h4>
          <p>${tweet.content}</p>
          <div class="tweet-actions">
            <i class="far fa-comment"></i>
            <i class="fas fa-retweet"></i>
            <i class="far fa-heart like-btn"></i>
            <i class="fas fa-share"></i>
          </div>
        </div>
      `;
      tweetFeed.insertBefore(newTweet, tweetFeed.children[1]);
      attachLikeListeners(); // Reattach like event listeners
    }
  
    // Toggle Like
    function attachLikeListeners() {
      document.querySelectorAll(".like-btn").forEach(button => {
        button.addEventListener("click", () => {
          button.classList.toggle("fas");
          button.classList.toggle("far");
          button.style.color = button.classList.contains("fas") ? "red" : "gray";
        });
      });
    }
  
    // Filter tweets based on hashtag input
    filterInput.addEventListener("input", () => {
      const filterText = filterInput.value.trim().toLowerCase();
      const tweets = getTweetsFromLocalStorage();
      tweetFeed.innerHTML = ""; // Clear current feed
  
      // Display filtered tweets
      tweets
        .filter(tweet => tweet.content.toLowerCase().includes(filterText))
        .forEach(displayTweet);
    });
  
    // Get tweets from localStorage
    function getTweetsFromLocalStorage() {
      const tweets = localStorage.getItem("tweets");
      return tweets ? JSON.parse(tweets) : [];
    }
  
    // Save tweets to localStorage
    function saveTweetsToLocalStorage(tweets) {
      localStorage.setItem("tweets", JSON.stringify(tweets));
    }
  
    // Load tweets from localStorage and display them
    function loadTweetsFromLocalStorage() {
      const tweets = getTweetsFromLocalStorage();
      tweets.forEach(displayTweet);
    }
  
    // Initial setup of the like buttons
    attachLikeListeners();
  });
  