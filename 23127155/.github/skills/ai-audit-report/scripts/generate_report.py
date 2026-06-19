import os
import sys
import re

def find_workspace_root():
    """Find the workspace root by looking for .github folder or using current directory."""
    current_path = os.getcwd()
    
    # Check if .github exists in current directory
    if os.path.exists(os.path.join(current_path, ".github")):
        return current_path
    
    # Walk up the directory tree looking for .github folder
    while current_path != os.path.dirname(current_path):
        if os.path.exists(os.path.join(current_path, ".github")):
            return current_path
        current_path = os.path.dirname(current_path)
    
    # If not found, return current working directory
    return os.getcwd()

def find_required_files(workspace_root):
    """Automatically find prompt_logs.md and AI_Audit_Report.md in the workspace."""
    log_file_path = None
    report_file_path = None
    
    # Search for prompt_logs.md and AI_Audit_Report.md
    for root, dirs, files in os.walk(workspace_root):
        if "prompt_logs.md" in files and not log_file_path:
            log_file_path = os.path.join(root, "prompt_logs.md")
        if "AI_Audit_Report.md" in files and not report_file_path:
            report_file_path = os.path.join(root, "AI_Audit_Report.md")
    
    # If prompt_logs.md not found, use workspace root
    if not log_file_path:
        log_file_path = os.path.join(workspace_root, "prompt_logs.md")
    
    # If AI_Audit_Report.md not found, default to workspace root
    if not report_file_path:
        report_file_path = os.path.join(workspace_root, "AI_Audit_Report.md")
    
    return log_file_path, report_file_path

def append_new_audit_logs(log_file_path, report_file_path):
    # 1. Check if the source log file exists
    if not os.path.exists(log_file_path):
        print(f"File {log_file_path} not found!")
        return

    with open(log_file_path, "r", encoding="utf-8") as f:
        log_content = f.read().strip()

    if not log_content:
        # If log is empty and report doesn't exist, create an empty file
        if not os.path.exists(report_file_path):
            with open(report_file_path, "w", encoding="utf-8") as f:
                f.write("I do not use any AI help in this exercise.\n")
        print(f"File {log_file_path} is empty. Nothing to update.")
        return

    # 2. Determine the current number of Interactions in the Report file
    current_interactions = 0
    file_exists = os.path.exists(report_file_path)
    
    if file_exists:
        with open(report_file_path, "r", encoding="utf-8") as f:
            report_content = f.read()
            # Count the number of "### Interaction " strings already in the file
            current_interactions = len(re.findall(r"### Interaction \d+", report_content))
            
            # If the file previously had "I do not use any AI help...", remove it to write new logs
            if "I do not use any AI help in this exercise." in report_content:
                current_interactions = 0
                file_exists = False  # Treat as a fresh write

    # 3. Scan all sessions in the log file using Regex
    session_pattern = r"### \[(\d{4}-\d{2}-\d{2} \d{2}:\d{2})(?::\d{2})?\]\s*-\s*([^\n]+)"
    matches = list(re.finditer(session_pattern, log_content))
    
    if not matches:
        print(f"No interactions found in the correct format in {log_file_path}!")
        return

    # 4. Filter structure: Only get sessions beyond the current count
    total_logs_in_source = len(matches)
    new_sessions_to_process = matches[current_interactions:]

    if not new_sessions_to_process:
        print(f"Synchronization complete! Report file already has {current_interactions}/{total_logs_in_source} interactions. No new logs added.")
        return

    # 5. Prepare to write file
    new_report_lines = []
    
    # If it's a completely new file or the previous file was empty, add the required header line
    if current_interactions == 0:
        new_report_lines.append("I use AI tools for the following tasks:\n")
        open_mode = "w"  # Write new / Overwrite the initial header
    else:
        open_mode = "a"  # Append to the existing file

    # Process only new sessions
    for i, match in enumerate(new_sessions_to_process):
        # Interaction number will continue increasing from the old count
        interaction_num = current_interactions + i + 1
        timestamp = match.group(1)
        ai_tool = match.group(2).strip()
        
        # Get the body content of this new session
        # Calculate the actual position in the overall log string
        actual_index = current_interactions + i
        start_pos = match.end()
        end_pos = matches[actual_index + 1].start() if actual_index + 1 < len(matches) else len(log_content)
        session_body = log_content[start_pos:end_pos].strip()
        
        # Extract Prompt and Response
        prompt_match = re.search(r"\*\*User Prompt:\*\*\s*\n(.*?)(?=\*\*AI Response:\*\*|$)", session_body, re.DOTALL)
        response_match = re.search(r"\*\*AI Response:\*\*\s*\n(.*)", session_body, re.DOTALL)
        
        user_prompt = prompt_match.group(1).strip() if prompt_match else "> (Prompt content not found)"
        ai_output = response_match.group(1).strip() if response_match else "> (Response content not found)"

        # Create block according to standard structure
        new_report_lines.append(f"### Interaction {interaction_num}")
        new_report_lines.append(f"* **Name of the AI tool**: {ai_tool}")
        new_report_lines.append(f"* **Date and time**: {timestamp}")
        new_report_lines.append(f"* **My prompt**: \n{user_prompt}")
        new_report_lines.append(f"* **The AI output**: \n{ai_output}\n")

    # 6. Proceed to write/append to report file
    with open(report_file_path, open_mode, encoding="utf-8") as f:
        # If appending ("a"), add a blank line at the start to separate from old content
        if open_mode == "a":
            f.write("\n")
        f.write("\n".join(new_report_lines))
        
    print(f"🎉 Successfully detected and added {len(new_sessions_to_process)} new interactions to {report_file_path}!")

if __name__ == "__main__":
    # Auto-detect workspace root and required files
    workspace_root = find_workspace_root()
    log_file_path, report_file_path = find_required_files(workspace_root)
    
    print(f"Workspace root: {workspace_root}")
    print(f"Log file: {log_file_path}")
    print(f"Report file: {report_file_path}")
    
    append_new_audit_logs(log_file_path, report_file_path)