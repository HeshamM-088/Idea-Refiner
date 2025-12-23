import { useState } from "react";
import { Sparkles, ArrowRight, Copy, Check, Moon, Sun } from "lucide-react";

const HeroSection = ({ isDarkMode, toggleDarkMode }) => {
  const [userIdea, setUserIdea] = useState("");
  const [improvedIdea, setImprovedIdea] = useState("");
  const [refinementInput, setRefinementInput] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleImprove = () => {
    if (!userIdea.trim()) return;

    setIsLoading(true);

    setTimeout(() => {
      setImprovedIdea(generateImprovedIdea(userIdea));
      setIsSubmitted(true);
      setIsLoading(false);
    }, 1200);
  };

  const handleRefine = () => {
    if (!refinementInput.trim()) return;

    setIsLoading(true);

    setTimeout(() => {
      setImprovedIdea(generateRefinedIdea(improvedIdea, refinementInput));
      setRefinementInput("");
      setIsLoading(false);
    }, 1200);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(improvedIdea);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleReset = () => {
    setUserIdea("");
    setImprovedIdea("");
    setRefinementInput("");
    setIsSubmitted(false);
    setIsCopied(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      {/* Dark Mode Toggle */}
      <div className="flex justify-end mb-6">
        <button
          onClick={toggleDarkMode}
          className="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:scale-105 active:scale-95"
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5 text-orange-500" />
          ) : (
            <Moon className="w-5 h-5 text-blue-900" />
          )}
        </button>
      </div>

      {/* Header */}
      <div className="text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white dark:bg-gray-800 rounded-full shadow-sm border border-orange-100 dark:border-orange-900/30 transition-colors duration-300">
          <Sparkles className="w-4 h-4 text-orange-500" />
          <span className="font-semibold  text-gray-700 dark:text-gray-300">
            AI-Powered Idea Refinement
          </span>
        </div>

        <h1 className=" mb-4 sm:mb-6 text-gray-900 dark:text-white px-4 transition-colors duration-300">
          Turn rough website ideas into clear, build-ready prompts
        </h1>

        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4 transition-colors duration-300">
          Start rough. Refine step by step. Build with confidence.
        </p>
      </div>

      {/* Initial Input Section */}
      <div
        className={`transition-all duration-500 ${
          isSubmitted ? "opacity-50 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <div className="mb-6">
          <label
            htmlFor="idea-input"
            className="block mb-3 font-bold text-gray-700 dark:text-gray-300 transition-colors duration-300"
          >
            What's your website idea?
          </label>
          <textarea
            id="idea-input"
            value={userIdea}
            onChange={(e) => setUserIdea(e.target.value)}
            placeholder="Example: I want to build a recipe app where users can save their favorite recipes and share them with friends..."
            className="w-full h-40 sm:h-48 px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder:text-gray-400 dark:placeholder:text-gray-500 text-gray-900 dark:text-white"
            disabled={isSubmitted}
          />
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
            Don't worry about details—just share your rough concept
          </p>
        </div>

        <button
          onClick={handleImprove}
          disabled={!userIdea.trim() || isSubmitted || isLoading}
          className="w-full sm:w-auto px-8 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 disabled:bg-gray-300 dark:disabled:bg-gray-700 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98]"
        >
          {isLoading && !isSubmitted ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Refining...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Improve my idea
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>

      {/* Improved Idea Card */}
      {isSubmitted && (
        <div className="mt-12 animate-fadeIn">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100 dark:border-gray-700 transition-colors duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-linear-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 dark:text-white transition-colors duration-300">
                  Refined Prompt
                </h3>
              </div>

              <button
                onClick={handleCopy}
                className="px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all flex items-center gap-2"
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="prose prose-gray dark:prose-invert max-w-none">
              <div className="p-4 bg-linear-to-br from-gray-50 to-orange-50/30 dark:from-gray-900 dark:to-orange-950/30 rounded-xl border border-gray-200 dark:border-gray-600 transition-colors duration-300">
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed transition-colors duration-300">
                  {improvedIdea}
                </p>
              </div>
            </div>

            {/* Refinement Input */}
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
              <label
                htmlFor="refinement-input"
                className="block mb-3 text-gray-700 dark:text-gray-300 transition-colors duration-300"
              >
                Add or change something
              </label>
              <textarea
                id="refinement-input"
                value={refinementInput}
                onChange={(e) => setRefinementInput(e.target.value)}
                placeholder="Example: Add a feature for meal planning... or Make it focus on vegetarian recipes..."
                className="w-full h-32 px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder:text-gray-400 dark:placeholder:text-gray-500 text-gray-900 dark:text-white"
              />
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
                Specify any changes or additions you'd like to make
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <button
                  onClick={handleRefine}
                  disabled={!refinementInput.trim() || isLoading}
                  className="flex-1 px-6 py-3 bg-blue-900 dark:bg-blue-700 text-white rounded-xl hover:bg-blue-800 dark:hover:bg-blue-600 disabled:bg-gray-300 dark:disabled:bg-gray-700 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 dark:shadow-blue-700/20 hover:shadow-xl hover:shadow-blue-900/30 dark:hover:shadow-blue-700/30 hover:scale-[1.02] active:scale-[0.98]"
                >
                  {isLoading && isSubmitted ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Refining...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Refine again
                    </>
                  )}
                </button>

                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Start over
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function generateImprovedIdea(idea) {
  return `Build a modern, responsive recipe sharing web application with the following features:

**Core Functionality:**
- User authentication system allowing users to create accounts and log in
- Personal recipe collection where users can save and organize their favorite recipes
- Recipe creation interface with fields for ingredients, instructions, prep time, and cooking time
- Social sharing features enabling users to share recipes with friends and the community

**User Experience:**
- Clean, intuitive interface with easy navigation between saved recipes
- Search and filter functionality to find recipes by name, ingredients, or category
- Responsive design that works seamlessly on desktop, tablet, and mobile devices
- Recipe cards with appealing imagery and quick-view summaries

**Technical Requirements:**
- Frontend: React with TypeScript for type safety
- Styling: Tailwind CSS for modern, responsive design
- State management for user data and recipe collections
- Form validation for recipe creation and editing
- Image upload capability for recipe photos

This refined prompt provides clear structure and specific requirements that developers can use to build your application with confidence.`;
}

function generateRefinedIdea(previousIdea, refinement) {
  return `${previousIdea}

**Updated Based on Your Feedback:**
${refinement}

**Additional Features:**
- Enhanced filtering for dietary preferences and restrictions
- Nutrition information display for each recipe
- Weekly meal planning calendar integration
- Shopping list generator based on selected recipes
- Recipe rating and review system`;
}

export default HeroSection;
